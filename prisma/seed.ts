import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const sampleProjects = [
  {
    name: "Pizzería Roma",
    locality: "Buenos Aires, Palermo",
    establishment_type: "RESTAURANTE",
    cuisine_type: "Italiana",
    price_range: "MEDIO",
    initial_budget: 500000,
    riskScore: 25, // Riesgo Bajo
  },
  {
    name: "Café Central",
    locality: "Buenos Aires, Recoleta",
    establishment_type: "CAFETERIA",
    cuisine_type: "Internacional",
    price_range: "MEDIO",
    initial_budget: 300000,
    riskScore: 35, // Riesgo Bajo
  },
  {
    name: "Burger Point",
    locality: "Buenos Aires, Villa Crick",
    establishment_type: "COMIDA_RAPIDA",
    cuisine_type: "Americana",
    price_range: "ECONOMICO",
    initial_budget: 250000,
    riskScore: 65, // Riesgo Medio
  },
  {
    name: "Food Truck Valencia",
    locality: "Valencia, Centro",
    establishment_type: "FOOD_TRUCK",
    cuisine_type: "Fusión",
    price_range: "ECONOMICO",
    initial_budget: 150000,
    riskScore: 55, // Riesgo Medio
  },
  {
    name: "Bar Sevilla Triana",
    locality: "Sevilla, Triana",
    establishment_type: "BAR",
    cuisine_type: "Española",
    price_range: "MEDIO",
    initial_budget: 400000,
    riskScore: 75, // Riesgo Alto
  },
  {
    name: "Restaurante Ejecutivo",
    locality: "Buenos Aires, Microcentro",
    establishment_type: "RESTAURANTE",
    cuisine_type: "Internacional",
    price_range: "PREMIUM",
    initial_budget: 800000,
    riskScore: 15, // Riesgo Bajo
  },
];

function generateMockAnalysis(projectData: any) {
  const score = projectData.riskScore;

  // Generar datos basados en el nivel de riesgo
  const isLowRisk = score <= 30;
  const isMediumRisk = score > 30 && score <= 70;

  return {
    overall_score: score,
    executive_summary: `Análisis de viabilidad para "${projectData.name}" en ${
      projectData.locality
    }. El proyecto presenta un nivel de riesgo ${
      score <= 30 ? "bajo" : score <= 70 ? "medio" : "alto"
    }. ${
      score <= 30
        ? "Se recomienda proceder con el proyecto."
        : score <= 70
        ? "Se recomienda reconsiderar algunos aspectos del plan."
        : "Alto nivel de riesgo. Se recomienda reconsiderar o ajustar significativamente el plan."
    }`,

    locality_context: {
      population: isLowRisk
        ? Math.floor(Math.random() * 200000) + 300000
        : Math.floor(Math.random() * 150000) + 100000,
      median_income: isLowRisk
        ? Math.floor(Math.random() * 200000) + 500000
        : Math.floor(Math.random() * 150000) + 300000,
      employment_rate:
        Math.round(
          (isLowRisk ? Math.random() * 10 + 85 : Math.random() * 10 + 75) * 10
        ) / 10,
      tourism_index:
        Math.round(
          (isLowRisk ? Math.random() * 4 + 6 : Math.random() * 4 + 2) * 10
        ) / 10,
      climate_data: {
        avg_temperature: Math.round((Math.random() * 8 + 18) * 10) / 10,
        rainfall_mm: Math.floor(Math.random() * 300) + 200,
        sunny_days: Math.floor(Math.random() * 80) + 250,
      },
    },

    competition_analysis: {
      total_competitors: isLowRisk
        ? Math.floor(Math.random() * 50) + 30
        : Math.floor(Math.random() * 80) + 50,
      by_type: {
        restaurante: Math.floor(Math.random() * (isLowRisk ? 15 : 25)) + 8,
        cafeteria: Math.floor(Math.random() * (isLowRisk ? 10 : 20)) + 3,
        bar: Math.floor(Math.random() * (isLowRisk ? 8 : 15)) + 3,
        food_truck: Math.floor(Math.random() * 8) + 1,
        comida_rapida: Math.floor(Math.random() * (isLowRisk ? 10 : 20)) + 5,
      },
      avg_rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
      market_saturation:
        Math.round(
          (isLowRisk ? Math.random() * 20 + 30 : Math.random() * 30 + 50) * 10
        ) / 10,
      competitive_advantage_score: isLowRisk
        ? Math.floor(Math.random() * 30) + 60
        : Math.floor(Math.random() * 30) + 30,
    },

    demand_analysis: {
      potential_customers: isLowRisk
        ? Math.floor(Math.random() * 25000) + 25000
        : Math.floor(Math.random() * 20000) + 10000,
      market_size_estimate: isLowRisk
        ? Math.floor(Math.random() * 25000000) + 20000000
        : Math.floor(Math.random() * 15000000) + 8000000,
      demand_score: isLowRisk
        ? Math.floor(Math.random() * 20) + 75
        : Math.floor(Math.random() * 25) + 45,
      peak_hours: ["12:00-14:00", "19:00-22:00"],
      seasonality_factor: Math.round((Math.random() * 0.4 + 0.8) * 100) / 100,
    },

    cost_analysis: {
      rent_estimate: Math.floor(projectData.initial_budget * 0.1),
      labor_costs: Math.floor(projectData.initial_budget * 0.15),
      supplies_costs: Math.floor(projectData.initial_budget * 0.2),
      utilities: Math.floor(projectData.initial_budget * 0.05),
      total_monthly_costs: Math.floor(projectData.initial_budget * 0.35),
      break_even_point: Math.floor(
        projectData.initial_budget *
          (isLowRisk ? 1.0 : isMediumRisk ? 1.3 : 1.8)
      ),
    },

    risk_factors: [
      {
        category: "Competencia",
        description: isLowRisk
          ? "Competencia moderada en la zona"
          : "Alta concentración de competidores similares",
        severity: isLowRisk ? "low" : isMediumRisk ? "medium" : "high",
        impact_score: isLowRisk
          ? Math.floor(Math.random() * 20) + 10
          : Math.floor(Math.random() * 30) + 40,
      },
      {
        category: "Ubicación",
        description: isLowRisk
          ? "Excelente ubicación con alto tráfico peatonal"
          : "Ubicación con tráfico limitado",
        severity: isLowRisk ? "low" : isMediumRisk ? "medium" : "high",
        impact_score: isLowRisk
          ? Math.floor(Math.random() * 15) + 5
          : Math.floor(Math.random() * 25) + 30,
      },
    ],
  };
}

async function main() {
  console.log("🧹 Limpiando base de datos...");

  // Limpiar datos existentes
  await prisma.message.deleteMany();
  await prisma.report.deleteMany();
  await prisma.projectInput.deleteMany();
  await prisma.project.deleteMany();

  console.log("📊 Creando proyectos de ejemplo...");

  for (const projectData of sampleProjects) {
    // Crear proyecto
    const project = await prisma.project.create({
      data: {
        name: projectData.name,
        riskScore: projectData.riskScore,
        status: "COMPLETED",
      },
    });

    // Crear entrada del proyecto
    await prisma.projectInput.create({
      data: {
        projectId: project.id,
        locality: projectData.locality,
        businessModel: projectData.establishment_type as any,
        cuisineType: projectData.cuisine_type,
        priceRange: projectData.price_range as any,
        initialBudget: projectData.initial_budget,
        capacity: 50, // Capacidad por defecto
        targetAudience: "Público general",
        additionalInfo: "Proyecto generado automáticamente para demostración",
      },
    });

    // Generar y crear reporte
    const analysis = generateMockAnalysis(projectData);

    await prisma.report.create({
      data: {
        projectId: project.id,
        executiveSummary: analysis.executive_summary,
        overallScore: analysis.overall_score,
        localityContext: analysis.locality_context,
        competitionAnalysis: analysis.competition_analysis,
        demandAnalysis: analysis.demand_analysis,
        costAnalysis: analysis.cost_analysis,
        riskFactors: analysis.risk_factors,
        assumptions: {
          data_sources: "Datos simulados para desarrollo",
          calculation_method: "Algoritmo de scoring ponderado",
          confidence_level: "85%",
        },
      },
    });

    console.log(
      `✅ Creado: ${project.name} (Riesgo: ${projectData.riskScore})`
    );
  }

  console.log("🎉 Seeding completado exitosamente!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
