"use client";

import { useLogbook } from "@/lib/logbook";
import type { EstadoUnidad, Rol } from "@/types/logbook";

const ROLES: { id: Rol; texto: string }[] = [
  { id: "mantenedor", texto: "Mantenedor" },
  { id: "operador", texto: "Operador" },
];

function guia(estado: EstadoUnidad, rol: Rol) {
  if (estado === "trabajos_ecm")
    return rol === "mantenedor" ? "Paso 1: confirma los trabajos y adjunta un PDF." : "Paso 1: cambia a Mantenedor para confirmar los trabajos.";
  if (estado === "trabajos_ecm_completados")
    return rol === "operador" ? "Paso 2: acepta los trabajos y consulta el PDF." : "Paso 2: cambia a Operador para aceptar los trabajos.";
  return "Paso 3: consulta los PDF en Resp. histórico.";
}

export function BarraPrototipo() {
  const l = useLogbook();
  return (
    <aside className="barra" aria-label="Controles del prototipo">
      <strong>Prototipo</strong>
      <div className="segmentos" role="group" aria-label="Ver como">
        {ROLES.map((r) => (
          <button key={r.id} type="button" aria-pressed={l.rol === r.id} onClick={() => l.setRol(r.id)}>{r.texto}</button>
        ))}
      </div>
      <p className="barra-guia" aria-live="polite">{guia(l.unidad.estado, l.rol)}</p>
      <label><input type="checkbox" checked={l.marcarNuevo} onChange={(e) => l.setMarcarNuevo(e.target.checked)} />Marcar lo nuevo</label>
      <label><input type="checkbox" checked={l.simularFallo} onChange={(e) => l.setSimularFallo(e.target.checked)} />Simular fallo de subida</label>
      <button type="button" className="boton boton-text" onClick={l.reiniciar}>Volver a empezar</button>
    </aside>
  );
}
