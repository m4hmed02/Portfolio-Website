import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Skill from "@/models/Skill";
import { checkAdminAuth } from "@/lib/auth";

// GET /api/skills - Public: fetch all skills
export async function GET() {
  try {
    await connectDB();
    const skills = await Skill.find({}).sort({ createdAt: -1 });
    return NextResponse.json(skills);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/skills - Protected: create a skill
export async function POST(req: NextRequest) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, category, proficiency, iconName, iconUrl } = body;

    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: "Skill name is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const skill = await Skill.create({
      name: name.trim(),
      category: category || "Frontend",
      proficiency: Number(proficiency) || 80,
      iconName: iconName || "Code",
      iconUrl: iconUrl || "",
    });

    return NextResponse.json(skill, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
