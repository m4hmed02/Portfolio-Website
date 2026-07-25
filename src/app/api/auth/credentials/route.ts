import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/models/Admin";
import bcrypt from "bcryptjs";
import { checkAdminAuth, signJwtToken, verifyJwtToken } from "@/lib/auth";

// PUT /api/auth/credentials - Protected: Update admin username and password
export async function PUT(req: NextRequest) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { newUsername, newPassword, currentPassword } = await req.json();

    if (!newUsername && !newPassword) {
      return NextResponse.json(
        { error: "Please provide a new username or new password to update." },
        { status: 400 }
      );
    }

    await connectDB();

    // Get current logged in username from JWT token cookie
    const token = req.cookies.get("admin_token")?.value;
    const payload = token ? verifyJwtToken(token) : null;
    const currentAdminUsername = payload?.username || process.env.ADMIN_USERNAME || "admin";

    let adminUser = await Admin.findOne({ username: currentAdminUsername });

    // Fallback: if admin not found by current token username, try finding any admin or default env
    if (!adminUser) {
      adminUser = await Admin.findOne({});
    }

    if (!adminUser) {
      // Seed initial admin user if none exists in DB
      const envPassword = process.env.ADMIN_PASSWORD || "admin123";
      const hashedPassword = await bcrypt.hash(envPassword, 10);
      adminUser = await Admin.create({
        username: currentAdminUsername,
        passwordHash: hashedPassword,
      });
    }

    // Verify current password if provided
    if (currentPassword) {
      const isMatch = await bcrypt.compare(currentPassword, adminUser.passwordHash);
      if (!isMatch) {
        return NextResponse.json(
          { error: "Incorrect current password" },
          { status: 400 }
        );
      }
    }

    // Check if newUsername is already taken by another admin
    const targetUsername = newUsername?.trim() || adminUser.username;
    if (newUsername && newUsername.trim() !== adminUser.username) {
      const existing = await Admin.findOne({ username: targetUsername });
      if (existing && existing._id.toString() !== adminUser._id.toString()) {
        return NextResponse.json(
          { error: "Username is already taken" },
          { status: 400 }
        );
      }
      adminUser.username = targetUsername;
    }

    if (newPassword && newPassword.trim()) {
      if (newPassword.trim().length < 6) {
        return NextResponse.json(
          { error: "Password must be at least 6 characters long" },
          { status: 400 }
        );
      }
      adminUser.passwordHash = await bcrypt.hash(newPassword.trim(), 10);
    }

    await adminUser.save();

    // Sign new JWT token
    const newToken = signJwtToken({ username: adminUser.username, role: "admin" });

    const response = NextResponse.json(
      { message: "Credentials updated successfully", username: adminUser.username },
      { status: 200 }
    );

    response.cookies.set({
      name: "admin_token",
      value: newToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Update credentials error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
