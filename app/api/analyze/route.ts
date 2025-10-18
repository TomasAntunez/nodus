import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { ProjectFormData } from "@/lib/types";

function generateMockAnalysis(formData: ProjectFormData) {
  // Generar diferentes niveles de riesgo de forma más equilibrada
  const riskLevel = Math.random();
  let baseScore: number;

  if (riskLevel < 0.3) {
    // 30% - Riesgo Bajo (80-95)
    baseScore = Math.floor(Math.random() * 15) + 80;
  } else if (riskLevel < 0.7) {
    // 40% - Riesgo Medio (50-79)
    baseScore = Math.floor(Math.random() * 30) + 50;
  } else {
    // 30% - Riesgo Alto (20-49)
    baseScore = Math.floor(Math.random() * 30) + 20;
  }

  return {
    overall_score: baseScore,
    executive_summary: `Análisis de viabilidad para "${formData.name}" en ${
      formData.locality
    }. El proyecto presenta un nivel de riesgo ${
      baseScore >= 80 ? "bajo" : baseScore >= 50 ? "medio" : "alto"
    }. ${
      baseScore >= 80
        ? "Se recomienda proceder con el proyecto."
        : baseScore >= 50
        ? "Se recomienda reconsiderar o ajustar el plan."
        : "Alto nivel de riesgo. Se recomienda reconsiderar o ajustar el plan."
    }`,
    locality_context: {
      population: Math.floor(Math.random() * 400000) + 100000, // 100K - 500K
      median_income: Math.floor(Math.random() * 200000) + 400000, // 400K - 600K
      employment_rate: Math.round((Math.random() * 15 + 80) * 10) / 10, // 80-95%, 1 decimal
      tourism_index: Math.round((Math.random() * 6 + 2) * 10) / 10, // 2-8, 1 decimal
      climate_data: {
        avg_temperature: Math.round((Math.random() * 8 + 18) * 10) / 10, // 18-26°C, 1 decimal
        rainfall_mm: Math.floor(Math.random() * 300) + 200, // 200-500mm
        sunny_days: Math.floor(Math.random() * 80) + 250, // 250-330 days
      },
    },
    competition_analysis: {
      total_competitors: Math.floor(Math.random() * 100) + 30, // 30-130
      by_type: {
        restaurante: Math.floor(Math.random() * 20) + 8,
        cafeteria: Math.floor(Math.random() * 15) + 3,
        bar: Math.floor(Math.random() * 12) + 3,
        food_truck: Math.floor(Math.random() * 8) + 1,
        comida_rapida: Math.floor(Math.random() * 15) + 5,
      },
      avg_rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10, // 3.5-5.0, 1 decimal
      market_saturation: Math.round((Math.random() * 40 + 40) * 10) / 1000, // 0.40-0.80, 2 decimals
      competitive_advantage_score: Math.floor(Math.random() * 50) + 30, // 30-80
    },
    demand_analysis: {
      potential_customers: Math.floor(Math.random() * 30000) + 15000, // 15K-45K
      market_size_estimate: Math.floor(Math.random() * 20000000) + 10000000, // 10M-30M
      demand_score: Math.floor(Math.random() * 30) + 60,
      peak_hours: ["12:00-14:00", "19:00-22:00"],
      seasonality_factor: Math.round((Math.random() * 0.4 + 0.8) * 100) / 100, // 0.8-1.2, 2 decimals
    },
    cost_analysis: {
      rent_estimate: Math.floor(formData.initial_budget * 0.1),
      labor_costs: Math.floor(formData.initial_budget * 0.15),
      supplies_costs: Math.floor(formData.initial_budget * 0.2),
      utilities: Math.floor(formData.initial_budget * 0.05),
      total_monthly_costs: Math.floor(formData.initial_budget * 0.35),
      break_even_point: Math.floor(formData.initial_budget * 1.2),
    },
    risk_factors: [
      {
        category: "Competencia",
        description: "Alto nivel de competencia en la zona",
        severity: "medium" as const,
        impact_score: Math.floor(Math.random() * 30) + 20,
      },
      {
        category: "Estacionalidad",
        description: "Variaciones estacionales en la demanda",
        severity: "low" as const,
        impact_score: Math.floor(Math.random() * 25) + 15,
      },
    ],
    assumptions: {
      demanda: "Demanda estable basada en datos históricos",
      costos: "Costos de insumos con inflación del 3-5% mensual",
      personal: "Personal capacitado disponible en el mercado local",
    },
  };
}

export async function POST(request: Request) {
  try {
    const formData: ProjectFormData = await request.json();
    console.log("[API] Starting mock analysis for:", formData.name);

    const project = await prisma.project.create({
      data: {
        name: formData.name,
        status: "ANALYZING",
        inputs: {
          create: {
            locality: formData.locality,
            businessModel: formData.business_model.toUpperCase() as any,
            priceRange: formData.price_range.toUpperCase() as any,
            initialBudget: formData.initial_budget,
            capacity: formData.capacity,
            cuisineType: formData.cuisine_type,
            targetAudience: formData.target_audience,
            additionalInfo: formData.additional_info,
          },
        },
      },
    });

    const analysisData = generateMockAnalysis(formData);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const report = await prisma.report.create({
      data: {
        projectId: project.id,
        executiveSummary: analysisData.executive_summary,
        localityContext: analysisData.locality_context,
        competitionAnalysis: analysisData.competition_analysis,
        demandAnalysis: analysisData.demand_analysis,
        costAnalysis: analysisData.cost_analysis,
        riskFactors: analysisData.risk_factors,
        assumptions: analysisData.assumptions,
        overallScore: analysisData.overall_score,
      },
    });

    await prisma.project.update({
      where: { id: project.id },
      data: {
        status: "COMPLETED",
        riskScore: analysisData.overall_score,
      },
    });

    const responseReport = {
      id: report.id,
      project_id: project.id,
      executive_summary: analysisData.executive_summary,
      locality_context: analysisData.locality_context,
      competition_analysis: analysisData.competition_analysis,
      demand_analysis: analysisData.demand_analysis,
      cost_analysis: analysisData.cost_analysis,
      risk_factors: analysisData.risk_factors,
      assumptions: analysisData.assumptions,
      overall_score: analysisData.overall_score,
      created_at: report.createdAt.toISOString(),
    };

    return NextResponse.json({
      success: true,
      report: responseReport,
      projectId: project.id,
    });
  } catch (error) {
    console.error("[API] Error in mock analysis:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Analysis failed",
      },
      { status: 500 }
    );
  }
}
