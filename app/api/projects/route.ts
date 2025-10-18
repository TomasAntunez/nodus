import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { updatedAt: "desc" },
      include: {
        inputs: true,
        reports: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    });

    // Transform to match frontend types
    const formattedProjects = projects.map((project) => ({
      id: project.id,
      name: project.name,
      created_at: project.createdAt.toISOString(),
      updated_at: project.updatedAt.toISOString(),
      risk_score: project.riskScore,
      status: project.status.toLowerCase(),
    }));

    return NextResponse.json({ projects: formattedProjects });
  } catch (error) {
    console.error("[API] Error fetching projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}
