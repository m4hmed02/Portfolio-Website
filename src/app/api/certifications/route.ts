import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Certification from "@/models/Certification";
import { checkAdminAuth } from "@/lib/auth";

// GET /api/certifications — Public
export async function GET() {
  try {
    await connectDB();
    // Sort by order ascending (lower number = first), then createdAt as tiebreaker
    const certifications = await Certification.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json(certifications);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/certifications — Protected
export async function POST(req: NextRequest) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { title, issuer, date, link, featured, order } = body;

    if (!title || !issuer || !link) {
      return NextResponse.json({ error: "Required fields missing." }, { status: 400 });
    }

    await connectDB();
    const certification = await Certification.create({
      title,
      issuer,
      date: date || "",
      link,
      featured: Boolean(featured),
      order: order !== undefined ? Number(order) : 0,
    });

    return NextResponse.json(certification, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
