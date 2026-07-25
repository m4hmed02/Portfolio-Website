import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/models/Admin";
import bcrypt from "bcryptjs";
import { signJwtToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 }
      );
    }

    await connectDB();

    // Check environment default credentials if no admin user exists in DB yet
    const envAdminUsername = process.env.ADMIN_USERNAME || "admin";
    const envAdminPassword = process.env.ADMIN_PASSWORD || "admin123";

    let isValid = false;

    // First check DB
    const adminUser = await Admin.findOne({ username });
    if (adminUser) {
      isValid = await bcrypt.compare(password, adminUser.passwordHash);
    } else if (username === envAdminUsername && password === envAdminPassword) {
      // Fallback matching env variables, and seed admin in DB
      isValid = true;
      const hashedPassword = await bcrypt.hash(password, 10);
      await Admin.create({ username, passwordHash: hashedPassword });
    }

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid username or password" },
        { status: 401 }
      );
    }

    // Sign JWT Token
    const token = signJwtToken({ username, role: "admin" });

    const response = NextResponse.json(
      { message: "Login successful", username },
      { status: 200 }
    );

    // Set HTTP-Only Cookie
    response.cookies.set({
      name: "admin_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { error: "Server error during authentication" },
      { status: 500 }
    );
  }
}
