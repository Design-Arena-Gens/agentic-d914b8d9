import type { Metadata } from "next";
import { Inter, Oxanium } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Oxanium({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Ecosistema XFI | Blueprint Consolidado",
  description:
    "Visión inmersiva del ecosistema XFI: realidades anidadas, tokenomía consciente y progresión transdimensional."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${display.variable}`}>
      <body className="relative overflow-x-hidden bg-[#030014]">
        <div className="starfield" aria-hidden />
        <main className="relative mx-auto min-h-screen max-w-6xl px-6 pb-16 pt-12">
          {children}
        </main>
      </body>
    </html>
  );
}
