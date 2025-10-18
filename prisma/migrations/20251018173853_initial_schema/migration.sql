-- CreateEnum
CREATE TYPE "project_status" AS ENUM ('DRAFT', 'ANALYZING', 'COMPLETED');

-- CreateEnum
CREATE TYPE "business_model" AS ENUM ('RESTAURANTE', 'CAFETERIA', 'BAR', 'FOOD_TRUCK', 'COMIDA_RAPIDA');

-- CreateEnum
CREATE TYPE "price_range" AS ENUM ('ECONOMICO', 'MEDIO', 'PREMIUM');

-- CreateEnum
CREATE TYPE "message_role" AS ENUM ('USER', 'ASSISTANT', 'SYSTEM');

-- CreateTable
CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "risk_score" INTEGER,
    "status" "project_status" NOT NULL DEFAULT 'DRAFT',

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_inputs" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "locality" TEXT NOT NULL,
    "business_model" "business_model" NOT NULL,
    "price_range" "price_range" NOT NULL,
    "initial_budget" INTEGER NOT NULL,
    "capacity" INTEGER NOT NULL,
    "cuisine_type" TEXT,
    "target_audience" TEXT,
    "additional_info" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_inputs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reports" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "executive_summary" TEXT NOT NULL,
    "locality_context" JSONB NOT NULL,
    "competition_analysis" JSONB NOT NULL,
    "demand_analysis" JSONB NOT NULL,
    "cost_analysis" JSONB NOT NULL,
    "risk_factors" JSONB NOT NULL,
    "assumptions" JSONB NOT NULL,
    "overall_score" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "messages" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "role" "message_role" NOT NULL,
    "content" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "project_inputs_project_id_key" ON "project_inputs"("project_id");

-- AddForeignKey
ALTER TABLE "project_inputs" ADD CONSTRAINT "project_inputs_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reports" ADD CONSTRAINT "reports_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
