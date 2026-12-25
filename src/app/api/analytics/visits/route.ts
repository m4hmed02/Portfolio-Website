import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import VisitStat from "@/models/VisitStat";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const today = new Date().toISOString().slice(0, 10);
    const sinceDate = new Date();
    sinceDate.setUTCDate(sinceDate.getUTCDate() - 29);
    const since = sinceDate.toISOString().slice(0, 10);
    const visits = await VisitStat.find({ day: { $gte: since, $lte: today } })
      .sort({ day: -1, updatedAt: -1 })
      .lean();

    const rows = visits.map((visit) => ({
      id: String(visit._id),
      day: visit.day,
      page: visit.page,
      source: visit.source,
      views: visit.views,
      lastVisitedAt: visit.updatedAt.toISOString(),
    }));

    return NextResponse.json({
      rows,
      totalViews: rows.reduce((total, visit) => total + visit.views, 0),
      todayViews: rows
        .filter((visit) => visit.day === today)
        .reduce((total, visit) => total + visit.views, 0),
    });
  } catch (error) {
    console.error("Failed to load visitor analytics.", error);
    return NextResponse.json(
      { error: "Unable to load visitor analytics." },
      { status: 500 }
    );
  }
}
