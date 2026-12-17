export type Rol = "mantenedor" | "operador";
export type EstadoUnidad = "trabajos_ecm" | "trabajos_ecm_completados" | "eof";

export interface Documento {
  nombre: string;
  tamanoBytes: number;
  url: string;
}

export interface Orden {
  id: string;
  informacion: string;
  coche: string;
  estado: string;
  fecha: string;
}

export interface Lectura {
  ubicacion: string;
  energiaKwh: number;
  kilometraje: number;
}

export interface FilaHistorico extends Lectura {
  id: string;
  unidad: string;
  estado: EstadoUnidad;
  usuario: string;
  fecha: string;
  documentos: Documento[];
}

export interface Unidad extends Lectura {
  id: string;
  estado: EstadoUnidad;
}

export interface DatosLogbook {
  unidad: Unidad;
  usuarios: Record<Rol, { nombre: string; rol: string }>;
  ubicaciones: string[];
  limites: { maxArchivos: number; maxMb: number };
  ordenes: Orden[];
  historico: FilaHistorico[];
}
