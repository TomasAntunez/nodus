// Mock data for development without database connection
import type { Project, Report, Message } from "./types"

export const mockProjects: Project[] = [
  {
    id: 1,
    name: "Restaurante en Barcelona Centro",
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    risk_score: 35,
    status: "completed",
  },
  {
    id: 2,
    name: "Cafetería Madrid Malasaña",
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    risk_score: 52,
    status: "completed",
  },
  {
    id: 3,
    name: "Food Truck Valencia",
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    risk_score: 68,
    status: "completed",
  },
  {
    id: 4,
    name: "Bar Sevilla Triana",
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    risk_score: null,
    status: "draft",
  },
]

export const mockReport: Report = {
  id: 1,
  project_id: 1,
  executive_summary:
    "El análisis indica un riesgo bajo-moderado (35/100) para abrir un restaurante en el centro de Barcelona. La zona presenta alta densidad poblacional, fuerte actividad turística y poder adquisitivo medio-alto. La competencia es intensa pero existe demanda suficiente para nuevos establecimientos diferenciados.",
  locality_context: {
    population: 1620343,
    median_income: 32500,
    employment_rate: 92.3,
    tourism_index: 8.7,
    climate_data: {
      avg_temperature: 18.5,
      rainfall_mm: 640,
      sunny_days: 250,
    },
  },
  competition_analysis: {
    total_competitors: 847,
    by_type: {
      restaurante: 523,
      cafeteria: 189,
      bar: 98,
      food_truck: 24,
      comida_rapida: 13,
    },
    avg_rating: 4.2,
    market_saturation: 0.68,
    competitive_advantage_score: 62,
  },
  demand_analysis: {
    potential_customers: 245000,
    market_size_estimate: 18500000,
    demand_score: 78,
    peak_hours: ["13:00-15:00", "20:00-23:00"],
    seasonality_factor: 1.3,
  },
  cost_analysis: {
    rent_estimate: 3500,
    labor_costs: 8500,
    supplies_costs: 6200,
    utilities: 850,
    total_monthly_costs: 19050,
    break_even_point: 42000,
  },
  risk_factors: [
    {
      category: "Competencia",
      description: "Alta saturación de mercado en la zona centro",
      severity: "medium",
      impact_score: 45,
    },
    {
      category: "Costes",
      description: "Alquileres elevados en ubicación premium",
      severity: "medium",
      impact_score: 38,
    },
    {
      category: "Regulación",
      description: "Normativas estrictas de licencias y horarios",
      severity: "low",
      impact_score: 22,
    },
  ],
  assumptions: {
    "Ticket medio": "€25-35 por persona",
    "Rotación diaria": "80-120 comensales",
    "Días operativos": "6 días/semana",
    "Margen bruto": "65-70%",
  },
  overall_score: 35,
  created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
}

export const mockMessages: Message[] = [
  {
    id: 1,
    project_id: 1,
    role: "user",
    content: "¿Cuál es el principal riesgo identificado?",
    created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    project_id: 1,
    role: "assistant",
    content:
      "El principal riesgo identificado es la alta saturación del mercado en el centro de Barcelona, con 847 competidores en la zona. Sin embargo, esto se compensa con una demanda robusta de 245,000 clientes potenciales y un índice turístico alto (8.7/10). La clave será la diferenciación y una propuesta de valor única.",
    created_at: new Date(Date.now() - 59 * 60 * 1000).toISOString(),
  },
  {
    id: 3,
    project_id: 1,
    role: "user",
    content: "¿Qué pasa si reduzco el presupuesto inicial a 80,000€?",
    created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 4,
    project_id: 1,
    role: "assistant",
    content:
      "Con un presupuesto reducido a €80,000, el riesgo aumentaría aproximadamente 12-15 puntos (score ~47-50). Esto limitaría las opciones de ubicación premium y la capacidad de inversión en equipamiento de calidad. Recomendaría considerar zonas periféricas del centro o modelos de negocio más ligeros como dark kitchen o formato reducido para mantener viabilidad.",
    created_at: new Date(Date.now() - 29 * 60 * 1000).toISOString(),
  },
]

export function getRiskLabel(score: number | null): { label: string; color: string } {
  if (score === null) return { label: "Sin analizar", color: "text-muted-foreground" }
  if (score <= 30) return { label: "Riesgo Bajo", color: "text-green-600" }
  if (score <= 50) return { label: "Riesgo Moderado", color: "text-yellow-600" }
  if (score <= 70) return { label: "Riesgo Alto", color: "text-orange-600" }
  return { label: "Riesgo Muy Alto", color: "text-red-600" }
}
