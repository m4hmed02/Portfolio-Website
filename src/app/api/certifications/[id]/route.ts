import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Certification from "@/models/Certification";
import { checkAdminAuth } from "@/lib/auth";

// PUT /api/certifications/[id] — Protected
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await req.json();
    const { title, issuer, date, link, featured, order } = body;

    // Explicitly build the update object with correct types
    const update: Record<string, unknown> = {};
    if (title !== undefined) update.title = String(title).trim();
    if (issuer !== undefined) update.issuer = String(issuer).trim();
    if (date !== undefined) update.date = String(date).trim();
    if (link !== undefined) update.link = String(link).trim();
    if (featured !== undefined) update.featured = Boolean(featured);
    if (order !== undefined) update.order = Number(order);

    await connectDB();
    const updated = await Certification.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true }
    );
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/certifications/[id] — Protected
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    const deleted = await Certification.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
