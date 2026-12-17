"use client";

import { useState } from "react";
import { aBorrador, aLectura, CamposLectura, validar, type ErroresLectura } from "@/components/CamposLectura";
import { Dialogo } from "@/components/Dialogo";
import { Icono } from "@/components/Icono";
import { ListaDocumentos } from "@/components/ListaDocumentos";
import { Origen } from "@/components/Origen";
import { ResumenLectura } from "@/components/ResumenLectura";
import { Uploader } from "@/components/Uploader";
import { useLogbook } from "@/lib/logbook";
import type { Documento } from "@/types/logbook";

export function DialogoConfirmarTrabajos({ onCerrar }: { onCerrar: () => void }) {
  const { unidad, confirmarTrabajos } = useLogbook();
  const [borrador, setBorrador] = useState(() => aBorrador(unidad));
  const [errores, setErrores] = useState<ErroresLectura>({});
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [paso, setPaso] = useState<"datos" | "resumen">("datos");
  const [envio, setEnvio] = useState<"inicial" | "enviando" | "error">("inicial");

  if (paso === "datos") {
    const continuar = () => {
      const e = validar(borrador);
      setErrores(e);
      if (!Object.keys(e).length) setPaso("resumen");
    };
    return (
      <Dialogo
        key="datos" titulo="Confirmar trabajos completados" onCerrar={onCerrar}
        pie={<>
          <button type="button" className="boton boton-outlined" onClick={onCerrar}>Cancelar</button>
          <button type="button" className="boton boton-filled" onClick={continuar}>Confirmar trabajos completados</button>
        </>}
      >
        <p>Cambiar estado de <strong>UT {unidad.id}</strong></p>
        <CamposLectura valor={borrador} errores={errores} onCambio={setBorrador} />
        <Uploader documentos={documentos} onCambio={setDocumentos} />
      </Dialogo>
    );
  }

  const enviando = envio === "enviando";
  const volver = () => { setEnvio("inicial"); setPaso("datos"); };
  const enviar = async () => {
    setEnvio("enviando");
    if (await confirmarTrabajos(aLectura(borrador), documentos)) onCerrar();
    else setEnvio("error");
  };
  return (
    <Dialogo
      key="resumen" titulo={`¿Seguro que quieres confirmar a EOF que los trabajos de UT ${unidad.id} están completados?`}
      onCerrar={volver} bloqueado={enviando}
      pie={<>
        <button type="button" className="boton boton-outlined" onClick={volver} disabled={enviando}>Cancelar</button>
        <button type="button" className="boton boton-filled" onClick={enviar} disabled={enviando}>
          {enviando && <span className="girar" aria-hidden="true" />}
          {enviando ? (documentos.length ? "Subiendo documentos…" : "Confirmando…") : envio === "error" ? "Reintentar" : "Confirmar trabajos completados"}
        </button>
      </>}
    >
      <p>El estado del tren permanecerá pendiente hasta que el operador confirme la transferencia. La información introducida es la siguiente:</p>
      <ResumenLectura lectura={aLectura(borrador)} />
      <section className="bloque nuevo">
        <h3 className="lm-title-small">Documentos adjuntos<Origen tipo="Propuesta" /></h3>
        {documentos.length ? <ListaDocumentos documentos={documentos} /> : <p>No has adjuntado ningún documento</p>}
        {documentos.length > 0 && <p className="ayuda">Después de confirmar no podrás quitarlos ni cambiarlos</p>}
      </section>
      <div role="alert" className="bloque">
        {envio === "error" && (
          <div className="banner">
            <Icono nombre="error_outline" />
            <p>No se han podido subir los documentos. El estado de la unidad no ha cambiado. Vuelve a intentarlo.<Origen tipo="Propuesta" /></p>
          </div>
        )}
      </div>
    </Dialogo>
  );
}
