import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  title: "PokéDealers - Marché de Cartes Pokémon",
  description:
    "Achetez, vendez et échangez des cartes Pokémon rares sur le marché PokéDealers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${manrope.variable} font-sans bg-slate-950 text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
