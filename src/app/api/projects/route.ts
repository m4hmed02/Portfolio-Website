import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import { checkAdminAuth } from "@/lib/auth";
import { createProjectSlug } from "@/lib/project-slug";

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
    const {
      title,
      slug,
      description,
      thumbnailUrl,
      tags,
      category,
      demoUrl,
      githubUrl,
      featured,
      order,
      problem,
      approach,
      result,
    } = body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof thumbnailUrl !== "string" ||
      !thumbnailUrl.trim()
    ) {
      return NextResponse.json(
        { error: "Title, description, and thumbnail URL are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const projectSlug = createProjectSlug(
      typeof slug === "string" && slug.trim() ? slug : title
    );
    const existingProjects = await Project.find({}, "title slug").lean();
    const slugExists = existingProjects.some(
      (existing) =>
        createProjectSlug(existing.slug || existing.title) === projectSlug
    );
    if (slugExists) {
      return NextResponse.json(
        { error: "A project with this slug already exists" },
        { status: 409 }
      );
    }

    const project = await Project.create({
      title: title.trim(),
      slug: projectSlug,
      description,
      thumbnailUrl,
      tags: Array.isArray(tags) ? tags : typeof tags === 'string' ? tags.split(',').map(t => t.trim()) : [],
      category: category || "Fullstack",
      demoUrl: demoUrl || "",
      githubUrl: githubUrl || "",
      featured: Boolean(featured),
      order: Number(order) || 0,
      problem: typeof problem === "string" ? problem.trim() : "",
      approach: typeof approach === "string" ? approach.trim() : "",
      result: typeof result === "string" ? result.trim() : "",
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
