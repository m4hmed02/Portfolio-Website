import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITestimonial extends Document {
  clientName: string;
  clientRole: string;
  clientAvatarUrl?: string;
  projectName: string;
  platform: string;
  rating: number;
  review: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema: Schema = new Schema(
  {
    clientName: { type: String, required: true, trim: true },
    clientRole: { type: String, required: true, trim: true },
    clientAvatarUrl: { type: String, default: "" },
    projectName: { type: String, required: true, trim: true },
    platform: { type: String, required: true, trim: true }, // e.g. Fiverr, Upwork, Direct
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    review: { type: String, required: true, trim: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial ||
  mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);

export default Testimonial;
