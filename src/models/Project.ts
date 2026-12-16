import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProject extends Document {
  title: string;
  slug?: string;
  description: string;
  thumbnailUrl: string; // Google drive link or standard image URL
  tags: string[];
  problem?: string;
  approach?: string;
  result?: string;
  category?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, trim: true, lowercase: true },
    description: { type: String, required: true },
    thumbnailUrl: { type: String, required: true },
    tags: { type: [String], default: [] },
    problem: { type: String, default: "" },
    approach: { type: String, default: "" },
    result: { type: String, default: "" },
    category: { type: String, default: "Fullstack" },
    demoUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);

export default Project;
