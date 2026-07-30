import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import { checkAdminAuth } from "@/lib/auth";

const DEFAULT_PROFILE = {
  email: "2704muhammadahmed@gmail.com",
  whatsapp: "923115168949",
  github: "https://github.com/m4hmed02",
  linkedin: "https://www.linkedin.com/in/dev-mahmed/",
  location: "Pakistan",
  resumeUrl: "",
};

// GET /api/profile - Public: fetch profile and social links
export async function GET() {
  try {
    await connectDB();
    let profile = await Profile.findOne({});
    if (!profile) {
      profile = await Profile.create(DEFAULT_PROFILE);
    }
    return NextResponse.json(profile);
  } catch (error: any) {
    return NextResponse.json(DEFAULT_PROFILE);
  }
}

// PUT /api/profile - Protected: update profile and social links
export async function PUT(req: NextRequest) {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { email, whatsapp, github, linkedin, location, resumeUrl } = body;

    await connectDB();
    let profile = await Profile.findOne({});

    if (!profile) {
      profile = await Profile.create({
        email: email || DEFAULT_PROFILE.email,
        whatsapp: whatsapp || DEFAULT_PROFILE.whatsapp,
        github: github || DEFAULT_PROFILE.github,
        linkedin: linkedin || DEFAULT_PROFILE.linkedin,
        location: location || DEFAULT_PROFILE.location,
        resumeUrl: resumeUrl || DEFAULT_PROFILE.resumeUrl,
      });
    } else {
      if (email !== undefined) profile.email = email;
      if (whatsapp !== undefined) profile.whatsapp = whatsapp;
      if (github !== undefined) profile.github = github;
      if (linkedin !== undefined) profile.linkedin = linkedin;
      if (location !== undefined) profile.location = location;
      if (resumeUrl !== undefined) profile.resumeUrl = resumeUrl;
      await profile.save();
    }

    return NextResponse.json(profile);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
