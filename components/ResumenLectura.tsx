import { numero } from "@/lib/formato";
import type { Lectura } from "@/types/logbook";

export function ResumenLectura({ lectura }: { lectura: Lectura }) {
  return (
    <dl className="resumen">
      <dt>Ubicación</dt><dd>{lectura.ubicacion}</dd>
      <dt>Contador de energía</dt><dd>{numero(lectura.energiaKwh)} kWh</dd>
      <dt>Kilometraje</dt><dd>{numero(lectura.kilometraje)} km</dd>
    </dl>
  );
}
