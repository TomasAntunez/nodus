-- RiskInsight Gastro Database Schema
-- Creates tables for projects, inputs, reports, and chat messages

-- Projects table: stores each analysis project
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  risk_score INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'analyzing', 'completed'))
);

-- Project inputs table: stores form data for each project
CREATE TABLE IF NOT EXISTS project_inputs (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  locality VARCHAR(255) NOT NULL,
  business_model VARCHAR(100) NOT NULL CHECK (business_model IN ('restaurante', 'cafeteria', 'bar', 'food_truck', 'comida_rapida')),
  price_range VARCHAR(50) NOT NULL CHECK (price_range IN ('economico', 'medio', 'premium')),
  initial_budget DECIMAL(12, 2) NOT NULL,
  capacity INTEGER NOT NULL,
  cuisine_type VARCHAR(100),
  target_audience VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Reports table: stores generated risk analysis reports
CREATE TABLE IF NOT EXISTS reports (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  executive_summary TEXT,
  locality_context JSONB,
  competition_analysis JSONB,
  demand_analysis JSONB,
  cost_analysis JSONB,
  risk_factors JSONB,
  assumptions JSONB,
  overall_score INTEGER CHECK (overall_score >= 0 AND overall_score <= 100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages table: stores AI chat conversation history
CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_project_inputs_project_id ON project_inputs(project_id);
CREATE INDEX IF NOT EXISTS idx_reports_project_id ON reports(project_id);
CREATE INDEX IF NOT EXISTS idx_messages_project_id ON messages(project_id);
CREATE INDEX IF NOT EXISTS idx_projects_updated_at ON projects(updated_at DESC);
