import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import JourneyItem from "@/models/JourneyItem";
import { checkAdminAuth } from "@/lib/auth";

// GET /api/journey — Public: get all journey items sorted by order
export async function GET() {
  try {
    await connectDB();
    const items = await JourneyItem.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json(items);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/journey — Protected: create a journey item
export async function POST(req: NextRequest) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { type, title, organization, period, description, order } = body;

    if (!title || !organization || !period || !description) {
      return NextResponse.json(
        { error: "Title, organization, period, and description are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const item = await JourneyItem.create({
      type: type || "education",
      title,
      organization,
      period,
      description,
      order: order ?? 0,
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
