import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProfile extends Document {
  email: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  location: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProfileSchema: Schema = new Schema(
  {
    email: { type: String, default: "2704muhammadahmed@gmail.com" },
    whatsapp: { type: String, default: "923115168949" },
    github: { type: String, default: "https://github.com/m4hmed02" },
    linkedin: { type: String, default: "https://www.linkedin.com/in/dev-mahmed/" },
    location: { type: String, default: "Pakistan" },
  },
  { timestamps: true }
);

const Profile: Model<IProfile> =
  mongoose.models.Profile || mongoose.model<IProfile>("Profile", ProfileSchema);

export default Profile;
