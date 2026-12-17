import { ESTADOS } from "@/lib/datos";
import type { EstadoUnidad } from "@/types/logbook";

export function EtiquetaEstado({ estado }: { estado: EstadoUnidad }) {
  const { texto, tono } = ESTADOS[estado];
  return <span className={`etiqueta etiqueta-${tono}`}>{texto}</span>;
}
