"use client";

import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, MapPin, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocalidadesSearch } from "@/hooks/use-localidades-search";

interface Localidad {
  nombre: string;
  provincia: string;
  departamento: string;
  municipio: string;
  displayName: string;
  fullName: string;
}

interface LocalitySelectProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

export function LocalitySelect({
  value,
  onChange,
  placeholder = "Buscar localidad...",
  required = false,
}: LocalitySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const [selectedLocalidad, setSelectedLocalidad] = useState<Localidad | null>(
    null
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { localidades, isLoading, error, searchLocalidades } =
    useLocalidadesSearch();

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Search when input changes
  useEffect(() => {
    if (inputValue && inputValue !== selectedLocalidad?.displayName) {
      searchLocalidades(inputValue);
      if (!isOpen) setIsOpen(true);
    } else if (!inputValue) {
      setIsOpen(false);
    }
  }, [inputValue, searchLocalidades, selectedLocalidad, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    // Clear selection if user is typing something different
    if (selectedLocalidad && newValue !== selectedLocalidad.displayName) {
      setSelectedLocalidad(null);
      onChange("");
    }
  };

  const handleSelectLocalidad = (localidad: Localidad) => {
    setSelectedLocalidad(localidad);
    setInputValue(localidad.displayName);
    onChange(localidad.displayName);
    setIsOpen(false);
  };

  const handleInputFocus = () => {
    if (inputValue && localidades.length > 0) {
      setIsOpen(true);
    }
  };

  const handleClear = () => {
    setInputValue("");
    setSelectedLocalidad(null);
    onChange("");
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Input
          ref={inputRef}
          id="locality"
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          required={required}
          className={cn(
            "pr-20 transition-colors",
            selectedLocalidad &&
              "border-green-600 focus:border-green-600 bg-green-100 dark:bg-green-900/20 text-green-900 dark:text-green-100 font-medium",
            isLoading && "border-blue-300 dark:border-blue-700",
            error && "border-red-500 focus:border-red-500"
          )}
        />

        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {selectedLocalidad && (
            <Check className="h-4 w-4 text-green-700 dark:text-green-400" />
          )}
          {isLoading && (
            <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
          )}
          {inputValue && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              onClick={handleClear}
            >
              ✕
            </Button>
          )}
        </div>

        {/* Dropdown - Moved inside the input container */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 z-[9999] mt-2 max-w-full rounded-lg border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 overflow-hidden">
            {error && (
              <div className="p-4 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 rounded-t-lg border-b border-red-200 dark:border-red-800">
                Error: {error}
              </div>
            )}

            {!error &&
              localidades.length === 0 &&
              !isLoading &&
              inputValue.length >= 2 && (
                <div className="p-4 text-sm text-slate-600 dark:text-slate-400 text-center">
                  No se encontraron localidades para "
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {inputValue}
                  </span>
                  "
                </div>
              )}

            {!error &&
              localidades.length === 0 &&
              !isLoading &&
              inputValue.length < 2 && (
                <div className="p-4 text-sm text-slate-600 dark:text-slate-400 text-center">
                  Escribe al menos 2 caracteres para buscar
                </div>
              )}

            {localidades.length > 0 && (
              <div className="max-h-64 overflow-y-auto overscroll-contain">
                <div className="p-2">
                  {localidades.map((localidad) => (
                    <button
                      key={localidad.displayName}
                      type="button"
                      className={cn(
                        "w-full text-left rounded-md px-3 py-3 text-sm transition-colors",
                        "hover:bg-blue-50 hover:text-blue-900 dark:hover:bg-blue-900/20 dark:hover:text-blue-100",
                        "focus:bg-blue-50 focus:text-blue-900 dark:focus:bg-blue-900/20 dark:focus:text-blue-100 focus:outline-none",
                        "border border-transparent hover:border-blue-200 dark:hover:border-blue-700",
                        selectedLocalidad?.displayName ===
                          localidad.displayName &&
                          "bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-900/30 dark:text-blue-100 dark:border-blue-600"
                      )}
                      onClick={() => handleSelectLocalidad(localidad)}
                    >
                      <div className="font-medium text-slate-900 dark:text-slate-100 mb-1 truncate">
                        {localidad.displayName}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {localidad.departamento} • {localidad.provincia}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-2 flex items-start gap-2">
        <div className="flex-1">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {selectedLocalidad ? (
              <span className="text-green-800 dark:text-green-300 font-medium">
                ✓ Seleccionado:{" "}
                <span className="font-semibold text-green-900 dark:text-green-200">
                  {selectedLocalidad.fullName}
                </span>
              </span>
            ) : (
              "Escribe para buscar localidades de Argentina"
            )}
          </p>
          {error && (
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
