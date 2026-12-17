"use client";

import { EtiquetaEstado } from "@/components/Etiqueta";
import { Icono } from "@/components/Icono";
import { ListaDocumentos } from "@/components/ListaDocumentos";
import { Origen } from "@/components/Origen";
import { fechaTexto, numero } from "@/lib/formato";
import { useLogbook } from "@/lib/logbook";

export function Historico() {
  const { historico, avisar } = useLogbook();
  return (
    <>
      <h1 className="lm-headline-small">Resp. histórico</h1>
      <section className="panel">
        <div className="panel-cabecera">
          <p className="ayuda">{historico.length} registros</p>
          <button type="button" className="boton boton-text" onClick={() => avisar("Esta función no está incluida en el prototipo")}>Mostrar filtros<Icono nombre="expand_more" pequeno /></button>
        </div>
        <div className="tabla-marco">
          <table>
            <thead>
              <tr>
                <th>UT</th><th>Responsabilidad</th><th>Usuario</th><th>Declaración de retorno al servicio</th>
                <th>Documentos de trabajos<Origen tipo="Pedido" /></th><th>Ubicación</th>
                <th className="num">Contador de energía (kWh)</th><th className="num">Kilometraje (km)</th><th>Fecha modificación</th>
              </tr>
            </thead>
            <tbody>
              {historico.map((h) => (
                <tr key={h.id}>
                  <td>{h.unidad}</td>
                  <td><EtiquetaEstado estado={h.estado} /></td>
                  <td>{h.usuario}</td>
                  <td>-</td>
                  <td>{h.documentos.length ? <ListaDocumentos documentos={h.documentos} enlace /> : "-"}</td>
                  <td>{h.ubicacion}</td>
                  <td className="num">{numero(h.energiaKwh)}</td>
                  <td className="num">{numero(h.kilometraje)}</td>
                  <td>{fechaTexto(h.fecha)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
