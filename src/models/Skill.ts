import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISkill extends Document {
  name: string;
  category: string; // Frontend, Backend, Database, DevOps, Tools, etc.
  proficiency: number; // 0 to 100
  iconName?: string; // e.g. Lucide icon name or image URL
  iconUrl?: string; // Optional custom icon / Google drive link
  createdAt: Date;
  updatedAt: Date;
}

const SkillSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true, default: "Frontend" },
    proficiency: { type: Number, required: true, min: 0, max: 100, default: 80 },
    iconName: { type: String, default: "Code" },
    iconUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

const Skill: Model<ISkill> =
  mongoose.models.Skill || mongoose.model<ISkill>("Skill", SkillSchema);

export default Skill;
