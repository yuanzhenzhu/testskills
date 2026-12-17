"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icono } from "@/components/Icono";
import { datos } from "@/lib/datos";
import { useLogbook } from "@/lib/logbook";

export function Navbar() {
  const ruta = usePathname();
  const { rol } = useLogbook();
  return (
    <header className="navbar">
      <strong className="lm-title-medium">Digital Logbook</strong>
      <nav aria-label="Principal">
        <Link href="/" aria-current={ruta === "/" ? "page" : undefined}>Operación</Link>
        <span title="No incluido en el prototipo">Test servicio histórico</span>
        <Link href="/historico" aria-current={ruta === "/historico" ? "page" : undefined}>Resp. histórico</Link>
      </nav>
      <div className="usuario"><Icono nombre="account_circle" />{datos.usuarios[rol].nombre}</div>
    </header>
  );
}
