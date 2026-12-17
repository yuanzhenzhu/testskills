import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Marco } from "@/components/Marco";
import { LogbookProvider } from "@/lib/logbook";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Logbook · Prototipo",
  description: "Prototipo con datos ficticios",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0..1,0&display=block" />
      </head>
      <body>
        <LogbookProvider>
          <Marco>{children}</Marco>
        </LogbookProvider>
      </body>
    </html>
  );
}
