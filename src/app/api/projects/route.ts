import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import { checkAdminAuth } from "@/lib/auth";

// GET /api/projects - Public: fetch all projects
export async function GET() {
  try {
    await connectDB();
    const projects = await Project.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json(projects);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/projects - Protected: create a project
export async function POST(req: NextRequest) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { title, description, thumbnailUrl, tags, category, demoUrl, githubUrl, featured, order } = body;

    if (!title || !description || !thumbnailUrl) {
      return NextResponse.json(
        { error: "Title, description, and thumbnail URL are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const project = await Project.create({
      title,
      description,
      thumbnailUrl,
      tags: Array.isArray(tags) ? tags : typeof tags === 'string' ? tags.split(',').map(t => t.trim()) : [],
      category: category || "Fullstack",
      demoUrl: demoUrl || "",
      githubUrl: githubUrl || "",
      featured: Boolean(featured),
      order: Number(order) || 0,
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
