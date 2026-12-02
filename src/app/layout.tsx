import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saráx Construtora & Incorporadora — Construção Estratégica",
  description:
    "Construindo sonhos. Entregando valor. Construção, incorporação e reforma estratégica em Brasília - DF e Entorno com orçamento fechado, acompanhamento de engenharia e Elevatta Pré-Moldados.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={instrumentSans.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
