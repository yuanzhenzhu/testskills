export function Icono({ nombre, pequeno }: { nombre: string; pequeno?: boolean }) {
  return <span className={`lm-icon${pequeno ? " icono-m" : ""}`} aria-hidden="true">{nombre}</span>;
}
