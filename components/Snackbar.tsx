"use client";

import { useEffect } from "react";
import { Icono } from "@/components/Icono";
import { useLogbook } from "@/lib/logbook";

export function Snackbar() {
  const { aviso, avisar } = useLogbook();
  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => avisar(null), 6000);
    return () => clearTimeout(t);
  }, [aviso, avisar]);
  return (
    <div role="status">
      {aviso && (
        <div className="snackbar">
          {aviso}
          <button type="button" className="boton-icono" aria-label="Cerrar aviso" onClick={() => avisar(null)}><Icono nombre="close" /></button>
        </div>
      )}
    </div>
  );
}
