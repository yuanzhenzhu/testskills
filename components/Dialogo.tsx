"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icono } from "@/components/Icono";

interface Props {
  titulo: string;
  children: ReactNode;
  pie: ReactNode;
  onCerrar: () => void;
  bloqueado?: boolean;
}

export function Dialogo({ titulo, children, pie, onCerrar, bloqueado }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return; // el selector de archivos también emite "cancel"
        e.preventDefault();
        if (!bloqueado) onCerrar();
      }}
    >
      <div className="dialogo-cabecera">
        <h2 id={id} className="lm-title-large">{titulo}</h2>
        <button type="button" className="boton-icono" aria-label="Cerrar" onClick={onCerrar} disabled={bloqueado}><Icono nombre="close" /></button>
      </div>
      <div className="dialogo-cuerpo">{children}</div>
      <div className="dialogo-pie">{pie}</div>
    </dialog>
  );
}
