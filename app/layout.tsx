import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SeguidoresRapidosX — Crescimento real para suas redes",
  description:
    "Plataforma de serviços para redes sociais: seguidores, curtidas, visualizações e mais para Instagram, TikTok, YouTube e Kwai. Pedidos rápidos, saldo em carteira e acompanhamento em tempo real.",
  metadataBase: new URL("https://seguidoresrapidosx.com.br"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
