/** Marca de revisión: distingue lo que se pidió de lo que propone el equipo. */
export function Origen({ tipo }: { tipo: "Pedido" | "Propuesta" }) {
  return <span className="origen">{tipo}</span>;
}
