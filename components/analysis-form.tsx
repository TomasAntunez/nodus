"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Loader2,
  MapPin,
  Store,
  ChefHat,
  Target,
  FileText,
} from "lucide-react";
import { LocalitySelect } from "@/components/ui/locality-select";
import type { ProjectFormData, BusinessModel, PriceRange } from "@/lib/types";

interface AnalysisFormProps {
  onSubmit: (data: ProjectFormData) => void;
  isLoading?: boolean;
}

export function AnalysisForm({
  onSubmit,
  isLoading = false,
}: AnalysisFormProps) {
  const [formData, setFormData] = useState<ProjectFormData>({
    name: "",
    locality: "",
    business_model: "restaurante",
    price_range: "medio",
    initial_budget: 100000,
    capacity: 50,
    cuisine_type: "",
    target_audience: "",
    additional_info: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateField = <K extends keyof ProjectFormData>(
    field: K,
    value: ProjectFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Nuevo Análisis de Riesgo
        </h1>
        <p className="text-muted-foreground">
          Completa los datos básicos de tu proyecto para obtener un análisis
          detallado de viabilidad y riesgo.
        </p>
      </div>

      {/* Project Name */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Información del Proyecto</CardTitle>
          <CardDescription>
            Dale un nombre identificativo a tu análisis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="name">Nombre del Proyecto</Label>
            <Input
              id="name"
              placeholder="Ej: Restaurante en Buenos Aires"
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Location */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <MapPin className="h-5 w-5 text-primary" />
            Ubicación
          </CardTitle>
          <CardDescription>
            Indica la ciudad o localidad de Argentina donde planeas abrir el
            negocio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LocalitySelect
            value={formData.locality}
            onChange={(value) => updateField("locality", value)}
            placeholder="Buscar localidad en Argentina..."
            required
          />
        </CardContent>
      </Card>

      {/* Business Model & Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Store className="h-5 w-5 text-primary" />
            Modelo de Negocio
          </CardTitle>
          <CardDescription>
            Define el tipo de establecimiento y rango de precios
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="business_model">Tipo de Establecimiento</Label>
              <Select
                value={formData.business_model}
                onValueChange={(value) =>
                  updateField("business_model", value as BusinessModel)
                }
              >
                <SelectTrigger id="business_model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="restaurante">Restaurante</SelectItem>
                  <SelectItem value="cafeteria">Cafetería</SelectItem>
                  <SelectItem value="bar">Bar / Tapas</SelectItem>
                  <SelectItem value="food_truck">Food Truck</SelectItem>
                  <SelectItem value="comida_rapida">Comida Rápida</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price_range">Rango de Precios</Label>
              <Select
                value={formData.price_range}
                onValueChange={(value) =>
                  updateField("price_range", value as PriceRange)
                }
              >
                <SelectTrigger id="price_range">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="economico">Económico ($)</SelectItem>
                  <SelectItem value="medio">Medio ($$)</SelectItem>
                  <SelectItem value="premium">Premium ($$$)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cuisine Type */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <ChefHat className="h-5 w-5 text-primary" />
            Tipo de Cocina
          </CardTitle>
          <CardDescription>
            Especifica el tipo de cocina para un análisis más preciso
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="cuisine_type">Tipo de Cocina</Label>
            <Input
              id="cuisine_type"
              placeholder="Ej: Mediterránea, Italiana, Asiática, Fusión, Parrilla..."
              value={formData.cuisine_type}
              onChange={(e) => updateField("cuisine_type", e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Optional Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Detalles Adicionales (Opcional)
          </CardTitle>
          <CardDescription>
            Información complementaria para un análisis más preciso
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="target_audience"
              className="flex items-center gap-2"
            >
              <Target className="h-4 w-4 text-primary" />
              Público Objetivo
            </Label>
            <Textarea
              id="target_audience"
              placeholder="Ej: Profesionales jóvenes, familias, turistas, estudiantes..."
              value={formData.target_audience}
              onChange={(e) => updateField("target_audience", e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="additional_info"
              className="flex items-center gap-2"
            >
              <FileText className="h-4 w-4 text-primary" />
              Información Adicional
            </Label>
            <Textarea
              id="additional_info"
              placeholder="Ej: Tengo experiencia previa en el sector, cuento con un local en mente, busco inversores..."
              value={formData.additional_info}
              onChange={(e) => updateField("additional_info", e.target.value)}
              rows={4}
            />
            <p className="text-xs text-muted-foreground">
              Cualquier detalle adicional que consideres relevante para el
              análisis
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
          className="min-w-[200px]"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analizando...
            </>
          ) : (
            "Generar Análisis"
          )}
        </Button>
      </div>
    </form>
  );
}
