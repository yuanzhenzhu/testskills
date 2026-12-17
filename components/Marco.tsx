import type { ReactNode } from "react";
import { BarraPrototipo } from "@/components/BarraPrototipo";
import { Navbar } from "@/components/Navbar";
import { Snackbar } from "@/components/Snackbar";

export function Marco({ children }: { children: ReactNode }) {
  return (
    <>
      <BarraPrototipo />
      <Navbar />
      <main className="pagina">{children}</main>
      <Snackbar />
    </>
  );
}
