"use client";

import { useState } from "react";
import { DialogoAceptarTrabajos } from "@/components/DialogoAceptarTrabajos";
import { DialogoConfirmarTrabajos } from "@/components/DialogoConfirmarTrabajos";
import { EtiquetaEstado } from "@/components/Etiqueta";
import { Icono } from "@/components/Icono";
import { TablaOrdenes } from "@/components/TablaOrdenes";
import { useLogbook } from "@/lib/logbook";

export function Operacion() {
  const { rol, unidad, avisar } = useLogbook();
  const [abierto, setAbierto] = useState(false);
  const mantenedor = rol === "mantenedor";
  const puedeActuar = unidad.estado === (mantenedor ? "trabajos_ecm" : "trabajos_ecm_completados");
  const noIncluido = () => avisar("Esta función no está incluida en el prototipo");
  const cerrar = () => setAbierto(false);

  return (
    <>
      <div className="cabecera">
        <div className="cabecera-titulo">
          <h1 className="lm-headline-small">UT {unidad.id}</h1>
          <EtiquetaEstado estado={unidad.estado} />
          <button type="button" className="boton boton-text" onClick={noIncluido}><Icono nombre="sync" pequeno />Cambiar unidades</button>
        </div>
        <div className="acciones">
          <button type="button" className="boton boton-outlined" disabled={mantenedor} onClick={noIncluido}>Crear orden de trabajo</button>
          <button type="button" className="boton boton-outlined" disabled={mantenedor} onClick={noIncluido}>Test de servicio</button>
          {puedeActuar && (
            <button type="button" className="boton boton-filled" onClick={() => setAbierto(true)}>
              {mantenedor ? "Confirmar trabajos completados" : "Aceptar trabajos"}
            </button>
          )}
        </div>
      </div>
      <TablaOrdenes />
      {abierto && (mantenedor ? <DialogoConfirmarTrabajos onCerrar={cerrar} /> : <DialogoAceptarTrabajos onCerrar={cerrar} />)}
    </>
  );
}
