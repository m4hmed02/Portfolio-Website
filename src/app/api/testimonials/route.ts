import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { REVIEW_PROJECT_TYPES } from "@/lib/testimonial-types";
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

// POST /api/testimonials — Public
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      clientName,
      clientRole,
      clientAvatarUrl,
      projectName,
      platform,
      rating,
      review,
      reviewType,
      featured,
    } = body;

    if (!clientName || !review) {
      return NextResponse.json({ error: "Name and review are required." }, { status: 400 });
    }

    // Check if the request is from an admin
    const isAuthenticated = await checkAdminAuth();

    if (
      !isAuthenticated &&
      (typeof reviewType !== "string" ||
        !REVIEW_PROJECT_TYPES.some((type) => type === reviewType))
    ) {
      return NextResponse.json(
        { error: "Please choose what kind of project your review is about." },
        { status: 400 }
      );
    }
    
    // If not authenticated, we treat it as a public review
    const finalRole = isAuthenticated && clientRole ? clientRole : "Guest User";
    const finalProject = isAuthenticated
      ? projectName || "Public Review"
      : reviewType;
    const finalPlatform = isAuthenticated && platform ? platform : "Website";
    const finalFeatured = isAuthenticated && featured !== undefined ? Boolean(featured) : false;

    await connectDB();
    const testimonial = await Testimonial.create({
      clientName,
      clientRole: finalRole,
      clientAvatarUrl: clientAvatarUrl || "",
      projectName: finalProject,
      platform: finalPlatform,
      rating: Number(rating) || 5,
      review,
      featured: finalFeatured,
    });

    return NextResponse.json(testimonial, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
