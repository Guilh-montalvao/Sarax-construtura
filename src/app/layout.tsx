import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const SITE_URL = "https://sarax-construtura-incorporadora.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sarax Construtora & Incorporadora — Construção Estratégica",
  description:
    "Construindo sonhos. Entregando valor. Construção, incorporação e reforma estratégica em Brasília - DF e Entorno com orçamento fechado, acompanhamento de engenharia e Elevatta Pré-Moldados.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Sarax Construtora & Incorporadora",
    title: "Sarax Construtora & Incorporadora — Construção Estratégica",
    description:
      "Construindo sonhos. Entregando valor. Construção, incorporação e reforma estratégica em Brasília - DF e Entorno com orçamento fechado e Elevatta Pré-Moldados.",
    images: [
      {
        url: "/images/og-sarax.jpg",
        width: 1200,
        height: 630,
        alt: "Sarax Construtora & Incorporadora — Solidez, inovação e compromisso",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarax Construtora & Incorporadora — Construção Estratégica",
    description:
      "Construindo sonhos. Entregando valor. Construção, incorporação e reforma estratégica em Brasília - DF e Entorno.",
    images: ["/images/og-sarax.jpg"],
  },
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
