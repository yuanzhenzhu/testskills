"use client";

import { useState } from "react";
import { aBorrador, aLectura, CamposLectura, validar, type ErroresLectura } from "@/components/CamposLectura";
import { Dialogo } from "@/components/Dialogo";
import { ListaDocumentos } from "@/components/ListaDocumentos";
import { Origen } from "@/components/Origen";
import { ResumenLectura } from "@/components/ResumenLectura";
import { useLogbook } from "@/lib/logbook";

export function DialogoAceptarTrabajos({ onCerrar }: { onCerrar: () => void }) {
  const { unidad, historico, aceptarTrabajos } = useLogbook();
  const [borrador, setBorrador] = useState(() => aBorrador(unidad));
  const [errores, setErrores] = useState<ErroresLectura>({});
  const [paso, setPaso] = useState<"datos" | "resumen">("datos");
  const [enviando, setEnviando] = useState(false);
  const documentos = historico.find((h) => h.unidad === unidad.id && h.estado === "trabajos_ecm_completados")?.documentos ?? [];

  if (paso === "datos") {
    const continuar = () => {
      const e = validar(borrador);
      setErrores(e);
      if (!Object.keys(e).length) setPaso("resumen");
    };
    return (
      <Dialogo
        key="datos" titulo="Aceptar trabajos" onCerrar={onCerrar}
        pie={<>
          <button type="button" className="boton boton-outlined" onClick={onCerrar}>Cancelar</button>
          <button type="button" className="boton boton-filled" onClick={continuar}>Aceptar trabajos</button>
        </>}
      >
        <p>Acabas de recibir la transferencia por parte del mantenedor.</p>
        <section className="bloque nuevo">
          <h3 className="lm-title-small">Documentación de los trabajos<Origen tipo="Pedido" /></h3>
          {documentos.length ? <ListaDocumentos documentos={documentos} enlace /> : <p>El mantenedor no ha adjuntado documentos</p>}
        </section>
        <p>Cambiar estado de <strong>UT {unidad.id}</strong></p>
        <CamposLectura valor={borrador} errores={errores} onCambio={setBorrador} />
      </Dialogo>
    );
  }

  const enviar = async () => {
    setEnviando(true);
    await aceptarTrabajos(aLectura(borrador));
    onCerrar();
  };
  return (
    <Dialogo
      key="resumen" titulo={`¿Seguro que quieres aceptar los trabajos de UT ${unidad.id}?`}
      onCerrar={() => setPaso("datos")} bloqueado={enviando}
      pie={<>
        <button type="button" className="boton boton-outlined" onClick={() => setPaso("datos")} disabled={enviando}>Cancelar</button>
        <button type="button" className="boton boton-filled" onClick={enviar} disabled={enviando}>
          {enviando && <span className="girar" aria-hidden="true" />}{enviando ? "Aceptando…" : "Aceptar trabajos"}
        </button>
      </>}
    >
      <p>La información introducida es la siguiente:</p>
      <ResumenLectura lectura={aLectura(borrador)} />
    </Dialogo>
  );
}
