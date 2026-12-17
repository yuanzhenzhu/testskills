import { Icono } from "@/components/Icono";
import { tamano } from "@/lib/formato";
import type { Documento } from "@/types/logbook";

interface Props {
  documentos: Documento[];
  /** Con enlace, cada PDF se abre en una ventana nueva. */
  enlace?: boolean;
  onQuitar?: (url: string) => void;
}

export function ListaDocumentos({ documentos, enlace, onQuitar }: Props) {
  return (
    <ul className="documentos">
      {documentos.map((d) => (
        <li key={d.url} className="documento">
          <Icono nombre="attach_file" pequeno />
          {enlace ? (
            <a className="documento-nombre" href={d.url} target="_blank" rel="noopener" title={d.nombre}>
              {d.nombre}<span className="oculto"> (se abre en una ventana nueva)</span>
            </a>
          ) : (
            <span className="documento-nombre" title={d.nombre}>{d.nombre}</span>
          )}
          <span className="ayuda">{tamano(d.tamanoBytes)}</span>
          {onQuitar && (
            <button type="button" className="boton-icono" aria-label={`Quitar ${d.nombre}`} onClick={() => onQuitar(d.url)}><Icono nombre="close" pequeno /></button>
          )}
        </li>
      ))}
    </ul>
  );
}
