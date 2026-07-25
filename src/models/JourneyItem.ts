import mongoose, { Schema, Document, Model } from "mongoose";

export type JourneyType = "education" | "experience" | "achievement";

export interface IJourneyItem extends Document {
  type: JourneyType;
  title: string;
  organization: string;
  period: string;
  description: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const JourneySchema: Schema = new Schema(
  {
    type: {
      type: String,
      enum: ["education", "experience", "achievement"],
      required: true,
      default: "education",
    },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    period: { type: String, required: true },
    description: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const JourneyItem: Model<IJourneyItem> =
  mongoose.models.JourneyItem ||
  mongoose.model<IJourneyItem>("JourneyItem", JourneySchema);

export default JourneyItem;
