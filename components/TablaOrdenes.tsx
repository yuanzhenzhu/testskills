"use client";

import { useState } from "react";
import { datos } from "@/lib/datos";
import { fechaTexto } from "@/lib/formato";

const componente = (informacion: string) => informacion.split(" — ")[0];
const unicos = (v: string[]) => [...new Set(v)].sort();

export function TablaOrdenes() {
  const [f, setF] = useState({ componente: "", coche: "", estado: "" });
  const filas = datos.ordenes.filter(
    (o) => (!f.componente || componente(o.informacion) === f.componente) && (!f.coche || o.coche === f.coche) && (!f.estado || o.estado === f.estado),
  );
  const filtro = (clave: keyof typeof f, todos: string, opciones: string[]) => (
    <div className="campo">
      <select aria-label={todos} value={f[clave]} onChange={(e) => setF({ ...f, [clave]: e.target.value })}>
        <option value="">{todos}</option>
        {opciones.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
  return (
    <section className="panel">
      <h2 className="lm-title-large">Órdenes de trabajo</h2>
      <div className="filtros">
        {filtro("componente", "Todos los componentes afectados", unicos(datos.ordenes.map((o) => componente(o.informacion))))}
        {filtro("coche", "Todos los coches", unicos(datos.ordenes.map((o) => o.coche)))}
        {filtro("estado", "Todos los estados", unicos(datos.ordenes.map((o) => o.estado)))}
      </div>
      <div className="tabla-marco">
        <table>
          <thead><tr><th>Orden de trabajo</th><th>Información</th><th>Coche</th><th>Estado</th><th>Fecha de creación</th></tr></thead>
          <tbody>
            {filas.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td><td>{o.informacion}</td><td>{o.coche}</td>
                <td className="compacta"><span className={`etiqueta etiqueta-${o.estado === "En curso" ? "info" : "neutral"}`}>{o.estado}</span></td>
                <td className="compacta">{fechaTexto(o.fecha)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filas.length && <p className="vacio">No hay órdenes de trabajo con estos filtros</p>}
      </div>
    </section>
  );
}
