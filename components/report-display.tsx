"use client";

import type React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { formatNumber, formatPercentage, formatTemperature } from "@/lib/utils";
import {
  Download,
  MapPin,
  Users,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  Cloud,
  Thermometer,
} from "lucide-react";
import type { Report } from "@/lib/types";
import { getRiskLabel } from "@/lib/mock-data";

interface ReportDisplayProps {
  report: Report;
  onOpenChat: () => void;
  onExportPDF: () => void;
}

export function ReportDisplay({
  report,
  onOpenChat,
  onExportPDF,
}: ReportDisplayProps) {
  const { label, color } = getRiskLabel(report.overall_score);

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Informe de Análisis de Riesgo
          </h1>
          <p className="text-muted-foreground">
            Generado el{" "}
            {new Date(report.created_at).toLocaleDateString("es-ES", {
              dateStyle: "long",
            })}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onOpenChat}>
            <MessageSquare className="mr-2 h-4 w-4" />
            Abrir Chat
          </Button>
          <Button onClick={onExportPDF}>
            <Download className="mr-2 h-4 w-4" />
            Exportar PDF
          </Button>
        </div>
      </div>

      {/* Overall Risk Score */}
      <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="text-2xl">
            Puntuación Global de Riesgo
          </CardTitle>
          <CardDescription>
            Evaluación integral basada en múltiples factores
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="flex h-32 w-32 items-center justify-center rounded-full border-8 border-primary/20 bg-background">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">
                  {report.overall_score}
                </div>
                <div className="text-xs text-muted-foreground">/ 100</div>
              </div>
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className={`text-lg font-semibold ${color}`}>
                    {label}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {report.overall_score}%
                  </span>
                </div>
                <Progress value={report.overall_score} className="h-3" />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {report.overall_score <= 30 &&
                  "Excelente oportunidad con riesgos controlados. Condiciones favorables para el éxito."}
                {report.overall_score > 30 &&
                  report.overall_score <= 50 &&
                  "Proyecto viable con riesgos moderados. Se recomienda planificación cuidadosa."}
                {report.overall_score > 50 &&
                  report.overall_score <= 70 &&
                  "Riesgos significativos identificados. Requiere estrategias de mitigación."}
                {report.overall_score > 70 &&
                  "Alto nivel de riesgo. Se recomienda reconsiderar o ajustar el plan."}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Executive Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            Resumen Ejecutivo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="leading-relaxed text-foreground">
            {report.executive_summary}
          </p>
        </CardContent>
      </Card>

      {/* Locality Context */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Contexto de la Localidad
          </CardTitle>
          <CardDescription>
            Datos demográficos y económicos de la zona
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              icon={<Users className="h-5 w-5" />}
              label="Población"
              value={formatNumber(report.locality_context.population, {
                compact: true,
              })}
              description="habitantes"
            />
            <StatCard
              icon={<DollarSign className="h-5 w-5" />}
              label="Ingreso Mediano"
              value={`$${formatNumber(report.locality_context.median_income, {
                compact: true,
              })}`}
              description="anual"
            />
            <StatCard
              icon={<TrendingUp className="h-5 w-5" />}
              label="Tasa de Empleo"
              value={formatPercentage(
                report.locality_context.employment_rate,
                1
              )}
              description="población activa"
            />
            <StatCard
              icon={<Users className="h-5 w-5" />}
              label="Índice Turístico"
              value={`${report.locality_context.tourism_index.toFixed(1)}/10`}
              description="actividad turística"
            />
            <StatCard
              icon={<Thermometer className="h-5 w-5" />}
              label="Temperatura Media"
              value={formatTemperature(
                report.locality_context.climate_data.avg_temperature
              )}
              description="anual"
            />
            <StatCard
              icon={<Cloud className="h-5 w-5" />}
              label="Días Soleados"
              value={report.locality_context.climate_data.sunny_days.toString()}
              description="días/año"
            />
          </div>
        </CardContent>
      </Card>

      {/* Competition Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Análisis de Competencia
          </CardTitle>
          <CardDescription>Panorama competitivo en la zona</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">
                Total Competidores
              </div>
              <div className="text-3xl font-bold text-foreground">
                {report.competition_analysis.total_competitors}
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">
                Valoración Media
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-bold text-foreground">
                  {report.competition_analysis.avg_rating.toFixed(1)}
                </div>
                <div className="text-sm text-muted-foreground">/ 5.0</div>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Distribución por Tipo
            </h4>
            <div className="space-y-2">
              {Object.entries(report.competition_analysis.by_type).map(
                ([type, count]) => (
                  <div key={type} className="flex items-center justify-between">
                    <span className="text-sm capitalize text-muted-foreground">
                      {type.replace("_", " ")}
                    </span>
                    <Badge variant="secondary">{count}</Badge>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">
                Saturación del Mercado
              </span>
              <span className="text-muted-foreground">
                {formatPercentage(
                  report.competition_analysis.market_saturation * 100,
                  1
                )}
              </span>
            </div>
            <Progress
              value={report.competition_analysis.market_saturation * 100}
              className="h-2"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">
                Ventaja Competitiva Potencial
              </span>
              <span className="text-muted-foreground">
                {report.competition_analysis.competitive_advantage_score}/100
              </span>
            </div>
            <Progress
              value={report.competition_analysis.competitive_advantage_score}
              className="h-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Demand Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Análisis de Demanda
          </CardTitle>
          <CardDescription>Estimación del mercado potencial</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard
              icon={<Users className="h-5 w-5" />}
              label="Clientes Potenciales"
              value={formatNumber(report.demand_analysis.potential_customers, {
                compact: true,
              })}
              description="en el área"
            />
            <StatCard
              icon={<DollarSign className="h-5 w-5" />}
              label="Tamaño del Mercado"
              value={`$${formatNumber(
                report.demand_analysis.market_size_estimate,
                { compact: true }
              )}`}
              description="estimado anual"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">
                Puntuación de Demanda
              </span>
              <span className="text-muted-foreground">
                {report.demand_analysis.demand_score}/100
              </span>
            </div>
            <Progress
              value={report.demand_analysis.demand_score}
              className="h-2"
            />
          </div>

          <div>
            <h4 className="mb-2 text-sm font-semibold text-foreground">
              Horarios Pico
            </h4>
            <div className="flex flex-wrap gap-2">
              {report.demand_analysis.peak_hours.map((hour) => (
                <Badge key={hour} variant="outline">
                  {hour}
                </Badge>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-muted/50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">
                Factor de Estacionalidad
              </span>
              <span className="text-lg font-bold text-primary">
                {report.demand_analysis.seasonality_factor}x
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Variación de demanda entre temporadas
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Cost Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            Análisis de Costes
          </CardTitle>
          <CardDescription>
            Estimación de gastos operativos mensuales
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <CostRow
              label="Alquiler"
              amount={report.cost_analysis.rent_estimate}
            />
            <CostRow
              label="Costes Laborales"
              amount={report.cost_analysis.labor_costs}
            />
            <CostRow
              label="Suministros"
              amount={report.cost_analysis.supplies_costs}
            />
            <CostRow
              label="Servicios"
              amount={report.cost_analysis.utilities}
            />
            <Separator />
            <CostRow
              label="Total Mensual"
              amount={report.cost_analysis.total_monthly_costs}
              highlight
            />
          </div>

          <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-foreground">
                  Punto de Equilibrio
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Ingresos mensuales necesarios
                </p>
              </div>
              <div className="text-2xl font-bold text-primary">
                $
                {formatNumber(report.cost_analysis.break_even_point, {
                  compact: true,
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Factors */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-primary" />
            Factores de Riesgo Identificados
          </CardTitle>
          <CardDescription>
            Principales riesgos y su impacto potencial
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {report.risk_factors.map((risk, index) => (
              <div key={index} className="rounded-lg border border-border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-foreground">
                        {risk.category}
                      </h4>
                      <Badge
                        variant={
                          risk.severity === "high"
                            ? "destructive"
                            : risk.severity === "medium"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {risk.severity === "high"
                          ? "Alto"
                          : risk.severity === "medium"
                          ? "Medio"
                          : "Bajo"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {risk.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-foreground">
                      {risk.impact_score}
                    </div>
                    <div className="text-xs text-muted-foreground">impacto</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Assumptions */}
      <Card>
        <CardHeader>
          <CardTitle>Supuestos del Análisis</CardTitle>
          <CardDescription>Parámetros utilizados en el cálculo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(report.assumptions).map(([key, value]) => (
              <div
                key={key}
                className="flex items-start gap-3 rounded-lg bg-muted/50 p-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground">
                    {key}
                  </div>
                  <div className="text-sm text-muted-foreground">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-primary">{icon}</div>
      <div className="mt-3">
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <div className="text-xs font-medium text-muted-foreground">{label}</div>
        <div className="mt-1 text-xs text-muted-foreground">{description}</div>
      </div>
    </div>
  );
}

function CostRow({
  label,
  amount,
  highlight = false,
}: {
  label: string;
  amount: number;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={`text-sm ${
          highlight ? "font-semibold text-foreground" : "text-muted-foreground"
        }`}
      >
        {label}
      </span>
      <span
        className={`${
          highlight
            ? "text-lg font-bold text-foreground"
            : "text-sm text-foreground"
        }`}
      >
        ${formatNumber(amount, { compact: true })}
      </span>
    </div>
  );
}
