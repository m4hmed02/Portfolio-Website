import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import {
  getPageCategory,
  isVisitSource,
} from "@/lib/visitor-analytics";
import VisitStat from "@/models/VisitStat";

function isDuplicateKeyError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

export async function POST(req: NextRequest) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { path, source } = payload as Record<string, unknown>;
  if (
    typeof path !== "string" ||
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.length > 200 ||
    !isVisitSource(source)
  ) {
    return NextResponse.json({ error: "Invalid visit data." }, { status: 400 });
  }

  if (
    path.startsWith("/admin") ||
    path === "/api" ||
    path.startsWith("/api/")
  ) {
    return new NextResponse(null, { status: 204 });
  }

  const filter = {
    day: new Date().toISOString().slice(0, 10),
    page: getPageCategory(path),
    source,
  };

  try {
    await connectDB();
    try {
      await VisitStat.updateOne(
        filter,
        { $inc: { views: 1 } },
        { upsert: true, setDefaultsOnInsert: true }
      );
    } catch (error) {
      if (!isDuplicateKeyError(error)) throw error;
      await VisitStat.updateOne(filter, { $inc: { views: 1 } });
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Failed to save anonymous visit analytics.", error);
    return NextResponse.json(
      { error: "Unable to record this visit." },
      { status: 500 }
    );
  }
}
