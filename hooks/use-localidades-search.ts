import { useState, useEffect, useCallback } from "react";

interface Localidad {
  nombre: string;
  provincia: string;
  departamento: string;
  municipio: string;
  displayName: string;
  fullName: string;
}

interface UseLocalidadesSearchResult {
  localidades: Localidad[];
  isLoading: boolean;
  error: string | null;
  searchLocalidades: (query: string) => void;
}

export function useLocalidadesSearch(): UseLocalidadesSearchResult {
  const [localidades, setLocalidades] = useState<Localidad[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchLocalidades = useCallback(async (query: string) => {
    if (!query || query.length < 2) {
      setLocalidades([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/localidades?q=${encodeURIComponent(query)}&limit=20`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al buscar localidades");
      }

      setLocalidades(data.localidades || []);
    } catch (err) {
      console.error("Error searching localidades:", err);
      setError(err instanceof Error ? err.message : "Error desconocido");
      setLocalidades([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Debounce the search function
  const [debouncedSearchLocalidades] = useState(() => {
    let timeoutId: NodeJS.Timeout;

    return (query: string) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        searchLocalidades(query);
      }, 300); // 300ms delay
    };
  });

  return {
    localidades,
    isLoading,
    error,
    searchLocalidades: debouncedSearchLocalidades,
  };
}
