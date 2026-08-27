import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OMNIROBIN INDEX 2026 | Top 10 Protocolos Cripto",
  description: "Los 10 Protocolos Cripto Invertibles estilo Robinhood. Arquitectura Web3 Omnichaín profesional para análisis institucional y hackathon.",
  openGraph: {
    title: "OMNIROBIN INDEX 2026",
    description: "Top 10 Protocolos Cripto · Arquitectura Omnichaín · Estilo Robinhood",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen bg-dark-900">{children}</body>
    </html>
  );
}