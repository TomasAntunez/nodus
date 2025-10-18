import { NextRequest, NextResponse } from "next/server";
import localsData from "@/constants/locals.json";

// Tipo simplificado que coincide con los datos reales del JSON
interface LocalidadData {
  nombre: string;
  provincia: {
    nombre: string;
  };
  departamento: {
    nombre: string;
  };
  municipio: {
    nombre: string | null;
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const limit = parseInt(searchParams.get("limit") || "20");

    if (!query || query.length < 2) {
      return NextResponse.json({ localidades: [] });
    }

    const queryLower = query.toLowerCase().trim();

    // Filtrar localidades que coincidan con el término de búsqueda
    const filteredLocalidades = (localsData.localidades as LocalidadData[])
      .filter((localidad) => {
        const nombreLocal = localidad.nombre.toLowerCase();
        const nombreProvincia = localidad.provincia.nombre.toLowerCase();
        const nombreDepartamento = localidad.departamento.nombre.toLowerCase();
        const nombreMunicipio = localidad.municipio.nombre?.toLowerCase() || "";

        return (
          nombreLocal.includes(queryLower) ||
          nombreProvincia.includes(queryLower) ||
          nombreDepartamento.includes(queryLower) ||
          nombreMunicipio.includes(queryLower) ||
          `${nombreLocal}, ${nombreProvincia}`.includes(queryLower)
        );
      })
      .slice(0, limit) // Limitar resultados
      .map((localidad) => ({
        nombre: localidad.nombre,
        provincia: localidad.provincia.nombre,
        departamento: localidad.departamento.nombre,
        municipio: localidad.municipio.nombre || localidad.departamento.nombre,
        displayName: `${localidad.nombre}, ${localidad.provincia.nombre}`,
        fullName: `${localidad.nombre}, ${localidad.departamento.nombre}, ${localidad.provincia.nombre}`,
      }));

    return NextResponse.json({
      localidades: filteredLocalidades,
      total: filteredLocalidades.length,
    });
  } catch (error) {
    console.error("[API] Error buscando localidades:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
