import mongoose, { Schema, Document, Model } from "mongoose";
import type { VisitSource } from "@/lib/visitor-analytics";
import { VISIT_SOURCES } from "@/lib/visitor-analytics";

export interface IVisitStat extends Document {
  day: string;
  page: string;
  source: VisitSource;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const VisitStatSchema: Schema = new Schema(
  {
    day: { type: String, required: true },
    page: { type: String, required: true },
    source: { type: String, enum: VISIT_SOURCES, required: true },
    views: { type: Number, required: true, min: 0, default: 0 },
  },
  { timestamps: true }
);

VisitStatSchema.index({ day: 1, page: 1, source: 1 }, { unique: true });

const VisitStat: Model<IVisitStat> =
  mongoose.models.VisitStat ||
  mongoose.model<IVisitStat>("VisitStat", VisitStatSchema);

export default VisitStat;
