"use client";

import { useRef, useState } from "react";
import { Icono } from "@/components/Icono";
import { ListaDocumentos } from "@/components/ListaDocumentos";
import { Origen } from "@/components/Origen";
import { datos } from "@/lib/datos";
import type { Documento } from "@/types/logbook";

const { maxArchivos, maxMb } = datos.limites;

interface Props {
  documentos: Documento[];
  onCambio: (d: Documento[]) => void;
}

export function Uploader({ documentos, onCambio }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [errores, setErrores] = useState<string[]>([]);
  const [encima, setEncima] = useState(false);
  const lleno = documentos.length >= maxArchivos;

  function anadir(archivos: File[]) {
    const nuevos = [...documentos];
    const fallos: string[] = [];
    for (const a of archivos) {
      if (a.type !== "application/pdf" && !a.name.toLowerCase().endsWith(".pdf")) fallos.push(`${a.name} no es un PDF`);
      else if (a.size > maxMb * 1024 * 1024) fallos.push(`${a.name} supera los ${maxMb} MB`);
      else if (nuevos.some((d) => d.nombre === a.name && d.tamanoBytes === a.size)) fallos.push(`${a.name} ya está adjunto`);
      else if (nuevos.length >= maxArchivos) fallos.push(`${a.name} no se ha añadido: el máximo es de ${maxArchivos} archivos`);
      else nuevos.push({ nombre: a.name, tamanoBytes: a.size, url: URL.createObjectURL(a) });
    }
    setErrores(fallos);
    onCambio(nuevos);
  }

  return (
    <section className="bloque nuevo" aria-label="Documentación de los trabajos">
      <h3 className="lm-title-small">Documentación de los trabajos (opcional)<Origen tipo="Pedido" /></h3>
      <div
        className="soltar"
        data-encima={encima}
        onDragOver={(e) => { e.preventDefault(); setEncima(true); }}
        onDragLeave={() => setEncima(false)}
        onDrop={(e) => { e.preventDefault(); setEncima(false); anadir(Array.from(e.dataTransfer.files)); }}
      >
        <Icono nombre="file_upload" />
        <div>
          <p>Arrastra aquí los PDF o selecciónalos</p>
          <p className="ayuda">Hasta {maxArchivos} archivos PDF de {maxMb} MB cada uno<Origen tipo="Propuesta" /></p>
        </div>
        <button type="button" className="boton boton-outlined" disabled={lleno} onClick={() => input.current?.click()}>Seleccionar</button>
        <input
          ref={input} type="file" accept="application/pdf,.pdf" multiple hidden
          onChange={(e) => { anadir(Array.from(e.target.files ?? [])); e.target.value = ""; }}
        />
      </div>
      <div role="alert" className="bloque">
        {errores.map((t) => <p key={t} className="error"><Icono nombre="error_outline" pequeno />{t}</p>)}
      </div>
      {documentos.length > 0 && (
        <ListaDocumentos
          documentos={documentos}
          onQuitar={(url) => { URL.revokeObjectURL(url); setErrores([]); onCambio(documentos.filter((d) => d.url !== url)); }}
        />
      )}
    </section>
  );
}
