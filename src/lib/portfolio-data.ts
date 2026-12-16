import "server-only";
import { connectDB } from "@/lib/mongodb";
import { createProjectSlug } from "@/lib/project-slug";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Testimonial from "@/models/Testimonial";

export interface ProjectData {
  _id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  tags: string[];
  category: string;
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
  order: number;
  slug: string;
  problem: string;
  approach: string;
  result: string;
}

export interface SkillData {
  _id: string;
  name: string;
  category: string;
  proficiency: number;
  iconName: string;
  iconUrl: string;
}

export interface TestimonialData {
  _id: string;
  clientName: string;
  clientRole: string;
  clientAvatarUrl: string;
  projectName: string;
  platform: string;
  rating: number;
  review: string;
  featured: boolean;
}

export async function getProjects(): Promise<ProjectData[]> {
  try {
    await connectDB();
    const records = await Project.find({}).sort({ order: 1, createdAt: -1 }).lean();
    const usedSlugs = new Set<string>();

    return records.map((project) => {
      const baseSlug = createProjectSlug(project.slug || project.title);
      let slug = baseSlug;

      if (usedSlugs.has(slug)) {
        slug = `${baseSlug}-${String(project._id).slice(-6)}`;
      }
      usedSlugs.add(slug);

      return {
        _id: String(project._id),
        title: project.title,
        description: project.description,
        thumbnailUrl: project.thumbnailUrl,
        tags: project.tags || [],
        category: project.category || "Fullstack",
        demoUrl: project.demoUrl || "",
        githubUrl: project.githubUrl || "",
        featured: Boolean(project.featured),
        order: project.order || 0,
        slug,
        problem: project.problem || "",
        approach: project.approach || "",
        result: project.result || "",
      };
    });
  } catch (error) {
    console.error("Failed to load projects for server rendering.", error);
    return [];
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectData | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}

export async function getSkills(): Promise<SkillData[]> {
  try {
    await connectDB();
    const records = await Skill.find({}).sort({ createdAt: -1 }).lean();

    return records.map((skill) => ({
      _id: String(skill._id),
      name: skill.name,
      category: skill.category || "Frontend",
      proficiency: skill.proficiency || 0,
      iconName: skill.iconName || "",
      iconUrl: skill.iconUrl || "",
    }));
  } catch (error) {
    console.error("Failed to load skills for server rendering.", error);
    return [];
  }
}

export async function getTestimonials(): Promise<TestimonialData[]> {
  try {
    await connectDB();
    const records = await Testimonial.find({}).sort({ createdAt: -1 }).lean();

    return records.map((testimonial) => ({
      _id: String(testimonial._id),
      clientName: testimonial.clientName,
      clientRole: testimonial.clientRole,
      clientAvatarUrl: testimonial.clientAvatarUrl || "",
      projectName: testimonial.projectName,
      platform: testimonial.platform,
      rating: testimonial.rating,
      review: testimonial.review,
      featured: Boolean(testimonial.featured),
    }));
  } catch (error) {
    console.error("Failed to load testimonials for server rendering.", error);
    return [];
  }
}
