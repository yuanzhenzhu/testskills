import { datos } from "@/lib/datos";
import type { Lectura } from "@/types/logbook";

export interface Borrador { ubicacion: string; energia: string; kilometraje: string }
export type ErroresLectura = Partial<Record<keyof Borrador, string>>;

export const aBorrador = (l: Lectura): Borrador => ({ ubicacion: l.ubicacion, energia: String(l.energiaKwh), kilometraje: String(l.kilometraje) });
export const aLectura = (b: Borrador): Lectura => ({ ubicacion: b.ubicacion, energiaKwh: Number(b.energia), kilometraje: Number(b.kilometraje) });

export function validar(b: Borrador): ErroresLectura {
  const e: ErroresLectura = {};
  if (!/^\d+$/.test(b.energia.trim())) e.energia = "Introduce el contador de energía con números enteros";
  if (!/^\d+$/.test(b.kilometraje.trim())) e.kilometraje = "Introduce el kilometraje con números enteros";
  return e;
}

interface Props { valor: Borrador; errores: ErroresLectura; onCambio: (b: Borrador) => void }

export function CamposLectura({ valor, errores, onCambio }: Props) {
  const texto = (clave: "energia" | "kilometraje", etiqueta: string) => (
    <div className="campo">
      <label htmlFor={clave}>{etiqueta}</label>
      <input
        id={clave} inputMode="numeric" autoComplete="off" required value={valor[clave]}
        aria-invalid={!!errores[clave]} aria-describedby={errores[clave] ? `${clave}-error` : undefined}
        onChange={(e) => onCambio({ ...valor, [clave]: e.target.value })}
      />
      {errores[clave] && <p id={`${clave}-error`} className="error" role="alert">{errores[clave]}</p>}
    </div>
  );
  return (
    <>
      <div className="campo">
        <label htmlFor="ubicacion">Ubicación*</label>
        <select id="ubicacion" value={valor.ubicacion} onChange={(e) => onCambio({ ...valor, ubicacion: e.target.value })}>
          {datos.ubicaciones.map((u) => <option key={u}>{u}</option>)}
        </select>
      </div>
      {texto("energia", "Contador de energía (kWh)*")}
      {texto("kilometraje", "Kilometraje (km)*")}
    </>
  );
}
