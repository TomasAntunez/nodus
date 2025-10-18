// TypeScript types matching the database schema

export type BusinessModel =
  | "restaurante"
  | "cafeteria"
  | "bar"
  | "food_truck"
  | "comida_rapida";
export type PriceRange = "economico" | "medio" | "premium";
export type ProjectStatus = "draft" | "analyzing" | "completed";
export type MessageRole = "user" | "assistant" | "system";

export interface Project {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  risk_score: number | null;
  status: ProjectStatus;
}

export interface ProjectInput {
  id: string;
  project_id: string;
  locality: string;
  business_model: BusinessModel;
  price_range: PriceRange;
  initial_budget: number;
  capacity: number;
  cuisine_type: string | null;
  target_audience: string | null;
  additional_info: string | null;
  created_at: string;
}

export interface LocalityContext {
  population: number;
  median_income: number;
  employment_rate: number;
  tourism_index: number;
  climate_data: {
    avg_temperature: number;
    rainfall_mm: number;
    sunny_days: number;
  };
}

export interface CompetitionAnalysis {
  total_competitors: number;
  by_type: Record<string, number>;
  avg_rating: number;
  market_saturation: number;
  competitive_advantage_score: number;
}

export interface DemandAnalysis {
  potential_customers: number;
  market_size_estimate: number;
  demand_score: number;
  peak_hours: string[];
  seasonality_factor: number;
}

export interface CostAnalysis {
  rent_estimate: number;
  labor_costs: number;
  supplies_costs: number;
  utilities: number;
  total_monthly_costs: number;
  break_even_point: number;
}

export interface RiskFactor {
  category: string;
  description: string;
  severity: "low" | "medium" | "high";
  impact_score: number;
}

export interface Report {
  id: string;
  project_id: string;
  executive_summary: string;
  locality_context: LocalityContext;
  competition_analysis: CompetitionAnalysis;
  demand_analysis: DemandAnalysis;
  cost_analysis: CostAnalysis;
  risk_factors: RiskFactor[];
  assumptions: Record<string, string>;
  overall_score: number;
  created_at: string;
}

export interface Message {
  id: string;
  project_id: string;
  role: MessageRole;
  content: string;
  created_at: string;
}

// Form data type for creating new projects
export interface ProjectFormData {
  name: string;
  locality: string;
  business_model: BusinessModel;
  price_range: PriceRange;
  initial_budget: number;
  capacity: number;
  cuisine_type?: string;
  target_audience?: string;
  additional_info?: string;
}
