// Risk Calculation Engine
// Implements weighted scoring algorithm based on multiple factors

import type {
  ProjectFormData,
  Report,
  LocalityContext,
  CompetitionAnalysis,
  DemandAnalysis,
  CostAnalysis,
  RiskFactor,
} from "./types"

interface ExternalData {
  competitorData: {
    total_competitors: number
    by_type: Record<string, number>
    avg_rating: number
    market_saturation: number
  }
  climateData: {
    avg_temperature: number
    rainfall_mm: number
    sunny_days: number
  }
  demographicData: {
    population: number
    median_income: number
    employment_rate: number
  }
  rentData: {
    rent_estimate: number
    labor_costs: number
    supplies_costs: number
    utilities: number
  }
}

// Weights for risk calculation (must sum to 1.0)
const RISK_WEIGHTS = {
  competition: 0.3, // 30% - Market saturation and competitive pressure
  demand: 0.25, // 25% - Market size and customer potential
  costs: 0.25, // 25% - Financial viability and break-even
  location: 0.15, // 15% - Demographics and economic factors
  external: 0.05, // 5% - Climate and external factors
}

export function calculateRiskScore(formData: ProjectFormData, externalData: ExternalData): Report {
  console.log("[v0] Starting risk calculation...")

  // Build report sections
  const localityContext = buildLocalityContext(externalData)
  const competitionAnalysis = buildCompetitionAnalysis(externalData, formData)
  const demandAnalysis = buildDemandAnalysis(externalData, formData)
  const costAnalysis = buildCostAnalysis(externalData, formData)
  const riskFactors = identifyRiskFactors(formData, externalData, competitionAnalysis, costAnalysis)

  // Calculate sub-scores (0-100, where higher = more risk)
  const competitionScore = calculateCompetitionRisk(competitionAnalysis, formData)
  const demandScore = calculateDemandRisk(demandAnalysis, formData)
  const costScore = calculateCostRisk(costAnalysis, formData)
  const locationScore = calculateLocationRisk(localityContext, formData)
  const externalScore = calculateExternalRisk(localityContext, formData)

  // Calculate weighted overall score
  const overallScore = Math.round(
    competitionScore * RISK_WEIGHTS.competition +
      demandScore * RISK_WEIGHTS.demand +
      costScore * RISK_WEIGHTS.costs +
      locationScore * RISK_WEIGHTS.location +
      externalScore * RISK_WEIGHTS.external,
  )

  console.log("[v0] Risk scores calculated:", {
    competition: competitionScore,
    demand: demandScore,
    cost: costScore,
    location: locationScore,
    external: externalScore,
    overall: overallScore,
  })

  // Generate executive summary
  const executiveSummary = generateExecutiveSummary(
    formData,
    overallScore,
    competitionAnalysis,
    demandAnalysis,
    localityContext,
  )

  // Build assumptions
  const assumptions = buildAssumptions(formData, costAnalysis)

  return {
    id: Date.now(),
    project_id: 0, // Will be set when saving to database
    executive_summary: executiveSummary,
    locality_context: localityContext,
    competition_analysis: competitionAnalysis,
    demand_analysis: demandAnalysis,
    cost_analysis: costAnalysis,
    risk_factors: riskFactors,
    assumptions,
    overall_score: overallScore,
    created_at: new Date().toISOString(),
  }
}

function buildLocalityContext(data: ExternalData): LocalityContext {
  const tourismIndex = calculateTourismIndex(data.demographicData.population, data.climateData.sunny_days)

  return {
    population: data.demographicData.population,
    median_income: data.demographicData.median_income,
    employment_rate: data.demographicData.employment_rate,
    tourism_index: tourismIndex,
    climate_data: data.climateData,
  }
}

function buildCompetitionAnalysis(data: ExternalData, formData: ProjectFormData): CompetitionAnalysis {
  const competitiveAdvantageScore = calculateCompetitiveAdvantage(
    data.competitorData.market_saturation,
    formData.price_range,
    formData.cuisine_type,
  )

  return {
    total_competitors: data.competitorData.total_competitors,
    by_type: data.competitorData.by_type,
    avg_rating: data.competitorData.avg_rating,
    market_saturation: data.competitorData.market_saturation,
    competitive_advantage_score: competitiveAdvantageScore,
  }
}

function buildDemandAnalysis(data: ExternalData, formData: ProjectFormData): DemandAnalysis {
  const potentialCustomers = Math.round(data.demographicData.population * 0.15) // 15% of population
  const avgSpend = formData.price_range === "premium" ? 45 : formData.price_range === "medio" ? 25 : 15
  const marketSizeEstimate = potentialCustomers * avgSpend * 12 // Annual estimate

  const demandScore = calculateDemandScore(
    data.demographicData.population,
    data.demographicData.median_income,
    formData.price_range,
  )

  const seasonalityFactor = calculateSeasonality(data.climateData.sunny_days)

  return {
    potential_customers: potentialCustomers,
    market_size_estimate: marketSizeEstimate,
    demand_score: demandScore,
    peak_hours: ["13:00-15:00", "20:00-23:00"],
    seasonality_factor: seasonalityFactor,
  }
}

function buildCostAnalysis(data: ExternalData, formData: ProjectFormData): CostAnalysis {
  const totalMonthlyCosts =
    data.rentData.rent_estimate + data.rentData.labor_costs + data.rentData.supplies_costs + data.rentData.utilities

  // Break-even calculation
  const avgTicket = formData.price_range === "premium" ? 45 : formData.price_range === "medio" ? 25 : 15
  const grossMargin = 0.65 // 65% typical for food service
  const breakEvenRevenue = Math.round(totalMonthlyCosts / grossMargin)

  return {
    rent_estimate: data.rentData.rent_estimate,
    labor_costs: data.rentData.labor_costs,
    supplies_costs: data.rentData.supplies_costs,
    utilities: data.rentData.utilities,
    total_monthly_costs: totalMonthlyCosts,
    break_even_point: breakEvenRevenue,
  }
}

function identifyRiskFactors(
  formData: ProjectFormData,
  data: ExternalData,
  competition: CompetitionAnalysis,
  costs: CostAnalysis,
): RiskFactor[] {
  const factors: RiskFactor[] = []

  // Competition risk
  if (competition.market_saturation > 0.6) {
    factors.push({
      category: "Competencia",
      description: "Alta saturación de mercado en la zona",
      severity: competition.market_saturation > 0.8 ? "high" : "medium",
      impact_score: Math.round(competition.market_saturation * 60),
    })
  }

  // Cost risk
  const costToRevenueRatio = costs.break_even_point / (formData.initial_budget * 0.1) // 10% monthly return target
  if (costToRevenueRatio > 0.8) {
    factors.push({
      category: "Costes",
      description: "Costes operativos elevados en relación al presupuesto",
      severity: costToRevenueRatio > 1.2 ? "high" : "medium",
      impact_score: Math.round(Math.min(costToRevenueRatio * 40, 60)),
    })
  }

  // Budget risk
  const minRecommendedBudget = costs.total_monthly_costs * 6 // 6 months runway
  if (formData.initial_budget < minRecommendedBudget) {
    factors.push({
      category: "Presupuesto",
      description: "Presupuesto inicial por debajo del recomendado",
      severity: formData.initial_budget < minRecommendedBudget * 0.7 ? "high" : "medium",
      impact_score: Math.round(((minRecommendedBudget - formData.initial_budget) / minRecommendedBudget) * 50),
    })
  }

  // Regulatory risk (always present but low)
  factors.push({
    category: "Regulación",
    description: "Normativas y licencias requeridas",
    severity: "low",
    impact_score: 22,
  })

  return factors
}

// Risk calculation functions (0-100, higher = more risk)

function calculateCompetitionRisk(competition: CompetitionAnalysis, formData: ProjectFormData): number {
  let risk = competition.market_saturation * 70 // Base risk from saturation

  // Adjust for competitive advantage
  risk -= (competition.competitive_advantage_score / 100) * 20

  // Adjust for average rating (lower ratings = opportunity)
  if (competition.avg_rating < 4.0) {
    risk -= 10
  }

  return Math.max(0, Math.min(100, risk))
}

function calculateDemandRisk(demand: DemandAnalysis, formData: ProjectFormData): number {
  // Inverse relationship: higher demand = lower risk
  let risk = 100 - demand.demand_score

  // Adjust for market size
  if (demand.market_size_estimate < 5000000) {
    risk += 15
  }

  return Math.max(0, Math.min(100, risk))
}

function calculateCostRisk(costs: CostAnalysis, formData: ProjectFormData): number {
  const monthlyBudget = formData.initial_budget / 12
  const costRatio = costs.total_monthly_costs / monthlyBudget

  let risk = costRatio * 50

  // High break-even point increases risk
  if (costs.break_even_point > 50000) {
    risk += 20
  }

  return Math.max(0, Math.min(100, risk))
}

function calculateLocationRisk(location: LocalityContext, formData: ProjectFormData): number {
  let risk = 50 // Base risk

  // Lower income = higher risk for premium establishments
  if (formData.price_range === "premium" && location.median_income < 30000) {
    risk += 20
  }

  // Higher income = lower risk
  if (location.median_income > 35000) {
    risk -= 15
  }

  // Employment rate impact
  risk -= (location.employment_rate - 85) * 0.5

  // Tourism helps
  risk -= location.tourism_index * 2

  return Math.max(0, Math.min(100, risk))
}

function calculateExternalRisk(location: LocalityContext, formData: ProjectFormData): number {
  let risk = 30 // Base risk

  // Climate impact (outdoor seating, foot traffic)
  if (location.climate_data.sunny_days < 200) {
    risk += 15
  }

  if (location.climate_data.avg_temperature < 12) {
    risk += 10
  }

  return Math.max(0, Math.min(100, risk))
}

// Helper calculation functions

function calculateTourismIndex(population: number, sunnyDays: number): number {
  // Simple tourism index based on population and climate
  const baseIndex = population > 1000000 ? 8 : population > 500000 ? 6 : 4
  const climateBonus = sunnyDays > 250 ? 1.5 : sunnyDays > 200 ? 1 : 0
  return Math.min(10, baseIndex + climateBonus)
}

function calculateCompetitiveAdvantage(saturation: number, priceRange: string, cuisineType?: string): number {
  let score = 50 // Base score

  // Lower saturation = higher advantage
  score += (1 - saturation) * 30

  // Unique cuisine type adds advantage
  if (cuisineType && cuisineType.length > 0) {
    score += 15
  }

  // Premium positioning can be advantageous in right markets
  if (priceRange === "premium") {
    score += 5
  }

  return Math.round(Math.min(100, score))
}

function calculateDemandScore(population: number, medianIncome: number, priceRange: string): number {
  let score = 50 // Base score

  // Population impact
  if (population > 1000000) score += 20
  else if (population > 500000) score += 15
  else if (population > 200000) score += 10

  // Income alignment with price range
  if (priceRange === "premium" && medianIncome > 35000) score += 15
  if (priceRange === "medio" && medianIncome > 25000) score += 10
  if (priceRange === "economico") score += 5

  return Math.round(Math.min(100, score))
}

function calculateSeasonality(sunnyDays: number): number {
  // Higher sunny days = more consistent demand
  if (sunnyDays > 250) return 1.3
  if (sunnyDays > 200) return 1.2
  return 1.1
}

function generateExecutiveSummary(
  formData: ProjectFormData,
  overallScore: number,
  competition: CompetitionAnalysis,
  demand: DemandAnalysis,
  location: LocalityContext,
): string {
  const riskLevel =
    overallScore <= 30 ? "bajo" : overallScore <= 50 ? "bajo-moderado" : overallScore <= 70 ? "moderado-alto" : "alto"

  const businessTypeLabel =
    formData.business_model === "restaurante"
      ? "restaurante"
      : formData.business_model === "cafeteria"
        ? "cafetería"
        : formData.business_model === "bar"
          ? "bar"
          : formData.business_model === "food_truck"
            ? "food truck"
            : "establecimiento de comida rápida"

  let summary = `El análisis indica un riesgo ${riskLevel} (${overallScore}/100) para abrir un ${businessTypeLabel} en ${formData.locality}. `

  // Add context about the locality
  if (location.population > 1000000) {
    summary += "La zona presenta alta densidad poblacional, "
  } else if (location.population > 500000) {
    summary += "La zona presenta densidad poblacional media-alta, "
  } else {
    summary += "La zona presenta densidad poblacional moderada, "
  }

  if (location.tourism_index > 7) {
    summary += "fuerte actividad turística y "
  } else if (location.tourism_index > 5) {
    summary += "actividad turística moderada y "
  }

  if (location.median_income > 32000) {
    summary += "poder adquisitivo alto. "
  } else if (location.median_income > 28000) {
    summary += "poder adquisitivo medio-alto. "
  } else {
    summary += "poder adquisitivo medio. "
  }

  // Add competition context
  if (competition.market_saturation > 0.7) {
    summary += "La competencia es intensa pero "
  } else if (competition.market_saturation > 0.5) {
    summary += "La competencia es moderada y "
  } else {
    summary += "La competencia es limitada y "
  }

  if (demand.potential_customers > 200000) {
    summary += "existe demanda suficiente para nuevos establecimientos diferenciados."
  } else {
    summary += "existe oportunidad para establecimientos bien posicionados."
  }

  return summary
}

function buildAssumptions(formData: ProjectFormData, costs: CostAnalysis): Record<string, string> {
  const ticketRange =
    formData.price_range === "premium" ? "€35-50" : formData.price_range === "medio" ? "€20-30" : "€10-18"

  const dailyCustomers =
    formData.capacity * (formData.business_model === "restaurante" ? 2.5 : formData.business_model === "bar" ? 3 : 2)

  return {
    "Ticket medio": `${ticketRange} por persona`,
    "Rotación diaria": `${Math.round(dailyCustomers * 0.7)}-${Math.round(dailyCustomers)} ${formData.business_model === "cafeteria" ? "clientes" : "comensales"}`,
    "Días operativos": formData.business_model === "food_truck" ? "5-6 días/semana" : "6 días/semana",
    "Margen bruto": "65-70%",
    "Periodo de maduración": "6-12 meses",
  }
}
