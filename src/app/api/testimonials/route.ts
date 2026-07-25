import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Testimonial from "@/models/Testimonial";
import { checkAdminAuth } from "@/lib/auth";

// GET /api/testimonials — Public
export async function GET() {
  try {
    await connectDB();
    const testimonials = await Testimonial.find({}).sort({ createdAt: -1 });
    return NextResponse.json(testimonials);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/testimonials — Protected
export async function POST(req: NextRequest) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { clientName, clientRole, clientAvatarUrl, projectName, platform, rating, review, featured } = body;

    if (!clientName || !clientRole || !projectName || !platform || !review) {
      return NextResponse.json({ error: "Required fields missing." }, { status: 400 });
    }

    await connectDB();
    const testimonial = await Testimonial.create({
      clientName,
      clientRole,
      clientAvatarUrl: clientAvatarUrl || "",
      projectName,
      platform,
      rating: Number(rating) || 5,
      review,
      featured: Boolean(featured),
    });

    return NextResponse.json(testimonial, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
