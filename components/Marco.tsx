"use client";

import type { ReactNode } from "react";
import { BarraPrototipo } from "@/components/BarraPrototipo";
import { Navbar } from "@/components/Navbar";
import { Snackbar } from "@/components/Snackbar";
import { useLogbook } from "@/lib/logbook";

export function Marco({ children }: { children: ReactNode }) {
  const { marcarNuevo } = useLogbook();
  return (
    <div data-marcar={marcarNuevo}>
      <BarraPrototipo />
      <Navbar />
      <main className="pagina">{children}</main>
      <Snackbar />
    </div>
  );
}
