import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const projectId = id;

    const report = await prisma.report.findFirst({
      where: { projectId },
      orderBy: { createdAt: "desc" },
    });

    if (!report) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    // Transform to match frontend types
    const formattedReport = {
      id: report.id,
      project_id: report.projectId,
      executive_summary: report.executiveSummary,
      locality_context: report.localityContext,
      competition_analysis: report.competitionAnalysis,
      demand_analysis: report.demandAnalysis,
      cost_analysis: report.costAnalysis,
      risk_factors: report.riskFactors,
      assumptions: report.assumptions,
      overall_score: report.overallScore,
      created_at: report.createdAt.toISOString(),
    };

    return NextResponse.json({ report: formattedReport });
  } catch (error) {
    console.error("[API] Error fetching report:", error);
    return NextResponse.json(
      { error: "Failed to fetch report" },
      { status: 500 }
    );
  }
}
