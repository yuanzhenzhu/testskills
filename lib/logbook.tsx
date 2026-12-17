"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { datos } from "@/lib/datos";
import { ahoraLocal } from "@/lib/formato";
import type { Documento, EstadoUnidad, FilaHistorico, Lectura, Rol, Unidad } from "@/types/logbook";

interface Contexto {
  rol: Rol;
  setRol: (r: Rol) => void;
  unidad: Unidad;
  historico: FilaHistorico[];
  aviso: string | null;
  avisar: (texto: string | null) => void;
  /** Sube los PDF (simulado) y cambia el estado. */
  confirmarTrabajos: (l: Lectura, documentos: Documento[]) => Promise<void>;
  aceptarTrabajos: (l: Lectura) => Promise<void>;
  reiniciar: () => void;
}

const LogbookContext = createContext<Contexto | null>(null);
const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function LogbookProvider({ children }: { children: ReactNode }) {
  const [rol, setRol] = useState<Rol>("mantenedor");
  const [unidad, setUnidad] = useState(datos.unidad);
  const [historico, setHistorico] = useState(datos.historico);
  const [aviso, avisar] = useState<string | null>(null);

  const cambiarEstado = useCallback(
    (estado: EstadoUnidad, l: Lectura, documentos: Documento[]) => {
      setUnidad((u) => ({ ...u, ...l, estado }));
      setHistorico((h) => [
        { id: `n${h.length + 1}`, unidad: unidad.id, estado, usuario: datos.usuarios[rol].nombre, ...l, fecha: ahoraLocal(), documentos },
        ...h,
      ]);
      avisar(`El estado de UT ${unidad.id} ha sido cambiado correctamente`);
    },
    [rol, unidad.id],
  );

  const valor = useMemo<Contexto>(
    () => ({
      rol, setRol, unidad, historico, aviso, avisar,
      async confirmarTrabajos(l, documentos) {
        await esperar(documentos.length ? 1600 : 500);
        cambiarEstado("trabajos_ecm_completados", l, documentos);
      },
      async aceptarTrabajos(l) {
        await esperar(500);
        cambiarEstado("eof", l, []);
      },
      reiniciar() {
        setRol("mantenedor");
        setUnidad(datos.unidad);
        setHistorico(datos.historico);
        avisar(null);
      },
    }),
    [rol, unidad, historico, aviso, cambiarEstado],
  );

  return <LogbookContext.Provider value={valor}>{children}</LogbookContext.Provider>;
}

export function useLogbook() {
  const c = useContext(LogbookContext);
  if (!c) throw new Error("useLogbook debe usarse dentro de LogbookProvider");
  return c;
}
