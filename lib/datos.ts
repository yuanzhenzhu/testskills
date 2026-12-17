import json from "@/datos/logbook.json";
import type { DatosLogbook, EstadoUnidad } from "@/types/logbook";

export const datos = json as DatosLogbook;

export const ESTADOS: Record<EstadoUnidad, { texto: string; tono: "info" | "attention" | "neutral" }> = {
  trabajos_ecm: { texto: "Resp.: EOF (Trabajos de ECM)", tono: "info" },
  trabajos_ecm_completados: { texto: "Resp.: EOF (Trabajos ECM completados)", tono: "attention" },
  eof: { texto: "Resp.: EOF", tono: "neutral" },
};
