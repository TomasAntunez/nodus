"use client";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, FileText, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";
import { getRiskLabel } from "@/lib/mock-data";

interface ProjectSidebarProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelectProject: (projectId: string) => void;
  onNewProject: () => void;
}

export function ProjectSidebar({
  projects,
  selectedProjectId,
  onSelectProject,
  onNewProject,
}: ProjectSidebarProps) {
  return (
    <div className="flex h-screen w-96 flex-shrink-0 flex-col border-r border-border bg-muted/30">
      {/* Header */}
      <div className="flex flex-shrink-0 items-center justify-between border-b border-border p-5">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Nodus</h2>
          <p className="text-sm text-muted-foreground">Gastro Platform</p>
        </div>
      </div>

      {/* New Project Button */}
      <div className="flex-shrink-0 p-5 border-b border-border/50">
        <Button onClick={onNewProject} className="w-full" size="lg">
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Análisis
        </Button>
      </div>

      {/* Projects List - with calculated height */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full px-4 py-4">
          <div className="mb-3">
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">
              Historial de Análisis
            </h3>
          </div>
          <ScrollArea className="h-[calc(100vh-220px)]">
            <div className="space-y-3 pr-4">
              {projects.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <FileText className="mb-3 h-12 w-12 text-muted-foreground/50" />
                  <p className="text-sm text-muted-foreground">
                    No hay proyectos aún
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Crea tu primer análisis
                  </p>
                </div>
              ) : (
                projects.map((project) => {
                  const { label, color } = getRiskLabel(project.risk_score);
                  const isSelected = project.id === selectedProjectId;

                  return (
                    <button
                      key={project.id}
                      onClick={() => onSelectProject(project.id)}
                      className={cn(
                        "w-full min-w-[280px] rounded-lg border p-4 text-left transition-all hover:border-primary/50 hover:bg-accent/5",
                        isSelected
                          ? "border-primary bg-accent/10"
                          : "border-border bg-card"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="truncate text-sm font-medium text-foreground leading-5">
                            {project.name}
                          </h3>
                          <p className="mt-1.5 text-xs text-muted-foreground">
                            {new Date(project.updated_at).toLocaleDateString(
                              "es-ES",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </p>
                        </div>
                        {project.risk_score !== null && (
                          <RiskBadge score={project.risk_score} />
                        )}
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <span className={cn("text-xs font-medium", color)}>
                          {label}
                        </span>
                        {project.risk_score !== null && (
                          <span className="text-xs text-muted-foreground">
                            {project.risk_score}/100
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

function RiskBadge({ score }: { score: number }) {
  const getIcon = () => {
    if (score <= 30) return <TrendingDown className="h-3 w-3 text-green-600" />;
    if (score <= 50) return <Minus className="h-3 w-3 text-yellow-600" />;
    return <TrendingUp className="h-3 w-3 text-red-600" />;
  };

  const getBgColor = () => {
    if (score <= 30) return "bg-green-100 text-green-700";
    if (score <= 50) return "bg-yellow-100 text-yellow-700";
    if (score <= 70) return "bg-orange-100 text-orange-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold",
        getBgColor()
      )}
    >
      {getIcon()}
      {score}
    </div>
  );
}
