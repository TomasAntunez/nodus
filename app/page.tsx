"use client";

import { useState, useEffect } from "react";
import { ProjectSidebar } from "@/components/project-sidebar";
import { AnalysisForm } from "@/components/analysis-form";
import { ReportDisplay } from "@/components/report-display";
import { ChatInterface } from "@/components/chat-interface";
import { mockMessages } from "@/lib/mock-data";
import type { ProjectFormData, Report, Project } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [view, setView] = useState<"form" | "report" | "chat">("form");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentReport, setCurrentReport] = useState<Report | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  // Cargar proyectos al iniciar
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await fetch("/api/projects");
      const data = await response.json();

      if (response.ok) {
        setProjects(data.projects);
        // Seleccionar el primer proyecto si existe
        if (data.projects.length > 0) {
          const firstProject = data.projects[0];
          setSelectedProjectId(firstProject.id);
          if (firstProject.status === "completed") {
            setView("report");
            loadReport(firstProject.id);
          }
        }
      }
    } catch (error) {
      console.error("Error loading projects:", error);
      toast({
        title: "Error",
        description: "No se pudieron cargar los proyectos",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadReport = async (projectId: string) => {
    try {
      const response = await fetch(`/api/projects/${projectId}/report`);
      const data = await response.json();

      if (response.ok) {
        setCurrentReport(data.report);
      } else {
        console.error("Report not found for project:", projectId);
      }
    } catch (error) {
      console.error("Error loading report:", error);
    }
  };

  const handleNewProject = () => {
    setView("form");
    setSelectedProjectId(null);
    setCurrentReport(null);
    setIsChatOpen(false);
  };

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setIsChatOpen(false);
    const project = projects.find((p) => p.id === projectId);
    if (project?.status === "completed") {
      setView("report");
      loadReport(projectId);
    } else {
      setCurrentReport(null);
      setView("form");
    }
  };

  const handleFormSubmit = async (data: ProjectFormData) => {
    setIsAnalyzing(true);
    console.log("[Frontend] Form submitted:", data);

    try {
      // Llamar a la API real
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        // Actualizar el estado con el nuevo proyecto y reporte
        setCurrentReport(result.report);
        setSelectedProjectId(result.projectId);
        setView("report");

        // Recargar la lista de proyectos
        await loadProjects();

        toast({
          title: "Análisis completado",
          description: `Puntuación de riesgo: ${result.report.overall_score}/100`,
        });
      } else {
        throw new Error(result.error || "Error en el análisis");
      }
    } catch (error) {
      console.error("[Frontend] Analysis error:", error);
      toast({
        title: "Error en el análisis",
        description:
          error instanceof Error
            ? error.message
            : "No se pudo completar el análisis. Por favor, intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleBackFromChat = () => {
    setIsChatOpen(false);
  };

  const handleExportPDF = () => {
    console.log("[v0] Exporting PDF...");
    toast({
      title: "Exportando PDF",
      description:
        "La funcionalidad de exportación estará disponible próximamente.",
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <ProjectSidebar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={handleSelectProject}
        onNewProject={handleNewProject}
      />

      <main className="flex flex-1 flex-col overflow-hidden">
        <div className="flex h-full overflow-hidden">
          {/* Contenido principal */}
          <div className="flex-1 overflow-auto">
            <div className="container mx-auto max-w-5xl p-8">
              {view === "form" && (
                <AnalysisForm
                  onSubmit={handleFormSubmit}
                  isLoading={isAnalyzing}
                />
              )}

              {view === "report" && currentReport && (
                <ReportDisplay
                  report={currentReport}
                  onOpenChat={handleOpenChat}
                  onExportPDF={handleExportPDF}
                />
              )}
            </div>
          </div>

          {/* Chat Panel Lateral */}
          {isChatOpen && currentReport && (
            <div className="w-96 flex-shrink-0 border-l border-border bg-background">
              <ChatInterface
                projectId={selectedProjectId || ""}
                projectName={selectedProject?.name || "Proyecto"}
                initialMessages={mockMessages}
                onBack={handleBackFromChat}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
