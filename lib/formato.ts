const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];
const dos = (n: number) => String(n).padStart(2, "0");

/** Las fechas se guardan sin zona horaria: se muestran tal cual. */
export function fechaTexto(iso: string) {
  const [dia, hora] = iso.split("T");
  const [a, m, d] = dia.split("-").map(Number);
  return `${d} ${MESES[m - 1]} ${a}, ${hora}`;
}

export function ahoraLocal() {
  const f = new Date();
  return `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}T${dos(f.getHours())}:${dos(f.getMinutes())}:${dos(f.getSeconds())}`;
}

export function numero(n: number) {
  return String(n).replace(/\B(?=(\d{3})+$)/g, ".");
}

export function tamano(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
}
