import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Formateo de números para la interfaz
export function formatNumber(
  value: number,
  options?: {
    style?: "decimal" | "currency" | "percent";
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    compact?: boolean;
  }
): string {
  const {
    style = "decimal",
    minimumFractionDigits = 0,
    maximumFractionDigits = style === "percent" ? 1 : 0,
    compact = false,
  } = options || {};

  // Para números muy grandes, usar notación compacta
  if (compact && value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (compact && value >= 1000) {
    return `${(value / 1000).toFixed(0)}K`;
  }

  const formatter = new Intl.NumberFormat("es-AR", {
    style,
    minimumFractionDigits,
    maximumFractionDigits,
    currency: style === "currency" ? "ARS" : undefined,
  });

  return formatter.format(value);
}

// Formateo específico para porcentajes
export function formatPercentage(value: number, decimals: number = 0): string {
  return `${value.toFixed(decimals)}%`;
}

// Formateo específico para temperatura
export function formatTemperature(value: number): string {
  return `${value.toFixed(1)}°C`;
}
