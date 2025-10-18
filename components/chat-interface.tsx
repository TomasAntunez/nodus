"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Bot, User, Sparkles, ArrowLeft } from "lucide-react";
import type { Message } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ChatInterfaceProps {
  projectId: string;
  projectName: string;
  initialMessages?: Message[];
  onBack: () => void;
}

export function ChatInterface({
  projectId,
  projectName,
  initialMessages = [],
  onBack,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      project_id: projectId,
      role: "user",
      content: input.trim(),
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const assistantMessage: Message = {
      id: `${Date.now()}-assistant`,
      project_id: projectId,
      role: "assistant",
      content: generateMockResponse(input),
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const suggestedQuestions = [
    "¿Cuáles son los principales riesgos?",
    "¿Qué pasa si reduzco el presupuesto?",
    "¿Cómo puedo mejorar la puntuación?",
    "¿Cuál es el mejor momento para abrir?",
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground">
              Chat Contextual
            </h2>
            <p className="text-sm text-muted-foreground">{projectName}</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">IA Activa</span>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="mx-auto max-w-3xl space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Bot className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                Asistente de Análisis
              </h3>
              <p className="mb-6 max-w-md text-sm text-muted-foreground">
                Pregúntame sobre el análisis de riesgo, simula escenarios o
                solicita recomendaciones específicas.
              </p>

              <div className="w-full max-w-md space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Preguntas sugeridas:
                </p>
                <div className="grid gap-2">
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => setInput(question)}
                      className="rounded-lg border border-border bg-card p-3 text-left text-sm text-foreground transition-colors hover:border-primary/50 hover:bg-accent/5"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))
          )}

          {isLoading && (
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8 border border-border">
                <AvatarFallback className="bg-primary/10">
                  <Bot className="h-4 w-4 text-primary" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-primary" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-border bg-card p-4">
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta o solicitud..."
              className="min-h-[60px] resize-none"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <Button
              type="submit"
              size="icon"
              className="h-[60px] w-[60px]"
              disabled={!input.trim() || isLoading}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Presiona Enter para enviar, Shift + Enter para nueva línea
          </p>
        </form>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex items-start gap-3", isUser && "flex-row-reverse")}>
      <Avatar className="h-8 w-8 border border-border">
        <AvatarFallback className={isUser ? "bg-muted" : "bg-primary/10"}>
          {isUser ? (
            <User className="h-4 w-4" />
          ) : (
            <Bot className="h-4 w-4 text-primary" />
          )}
        </AvatarFallback>
      </Avatar>

      <div
        className={cn("flex-1 space-y-1", isUser && "flex flex-col items-end")}
      >
        <div
          className={cn(
            "inline-block rounded-lg p-4",
            isUser
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-card text-foreground"
          )}
        >
          <p className="whitespace-pre-wrap text-sm leading-relaxed">
            {message.content}
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          {new Date(message.created_at).toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}

function generateMockResponse(input: string): string {
  const lowerInput = input.toLowerCase();

  if (lowerInput.includes("riesgo") || lowerInput.includes("principales")) {
    return "Los principales riesgos identificados son:\n\n1. **Alta saturación del mercado** (impacto: 45) - Existe una competencia significativa en la zona con 847 establecimientos similares.\n\n2. **Costes elevados** (impacto: 38) - Los alquileres en ubicaciones premium pueden afectar la rentabilidad inicial.\n\n3. **Regulación** (impacto: 22) - Las normativas locales pueden requerir tiempo y recursos adicionales.\n\nSin embargo, la demanda robusta y el alto índice turístico compensan estos riesgos.";
  }

  if (lowerInput.includes("presupuesto") || lowerInput.includes("reduzco")) {
    return "Si reduces el presupuesto inicial, el impacto en el riesgo dependerá de la cantidad:\n\n• **Reducción del 10-20%**: Riesgo aumenta ~5-8 puntos. Podrías compensar con ubicaciones alternativas o equipamiento de segunda mano.\n\n• **Reducción del 30-40%**: Riesgo aumenta ~12-15 puntos. Recomendaría considerar modelos más ligeros como dark kitchen o formato reducido.\n\n• **Reducción >50%**: Riesgo aumenta significativamente. Sería mejor replantear el modelo de negocio o buscar financiación adicional.\n\n¿Tienes un presupuesto específico en mente?";
  }

  if (lowerInput.includes("mejorar") || lowerInput.includes("puntuación")) {
    return "Para mejorar tu puntuación de riesgo, considera estas estrategias:\n\n1. **Diferenciación clara**: Desarrolla una propuesta de valor única que te distinga de los 847 competidores.\n\n2. **Ubicación estratégica**: Busca zonas con menor saturación pero buena accesibilidad.\n\n3. **Optimización de costes**: Negocia contratos de alquiler favorables o considera espacios compartidos.\n\n4. **Marketing digital**: Invierte en presencia online para captar al público objetivo antes de abrir.\n\n5. **Alianzas locales**: Colabora con proveedores y negocios complementarios.\n\n¿Quieres profundizar en alguna de estas estrategias?";
  }

  if (
    lowerInput.includes("momento") ||
    lowerInput.includes("cuándo") ||
    lowerInput.includes("abrir")
  ) {
    return "Según el análisis de estacionalidad (factor 1.3x), el mejor momento para abrir sería:\n\n**Recomendación: Primavera (Marzo-Abril)**\n\n• Aprovecha el aumento de actividad turística\n• Clima favorable (250 días soleados/año)\n• Permite establecerte antes de la temporada alta de verano\n• Evita la competencia de aperturas en septiembre\n\nLos horarios pico identificados son 13:00-15:00 y 20:00-23:00, así que asegúrate de tener personal suficiente en esos períodos.\n\n¿Necesitas un plan de lanzamiento detallado?";
  }

  return "Entiendo tu pregunta. Basándome en el análisis de riesgo de tu proyecto, puedo ayudarte con:\n\n• Interpretación detallada de cualquier sección del informe\n• Simulación de escenarios alternativos\n• Recomendaciones específicas para tu situación\n• Estrategias de mitigación de riesgos\n\n¿Podrías ser más específico sobre qué aspecto te gustaría explorar?";
}
