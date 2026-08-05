import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Casa Sirio — Location saisonnière à Marbella",
  description:
    "Maison jumelée avec grande terrasse et piscine dans une résidence privée à Nueva Andalucía, Marbella. 3 chambres, 5 voyageurs. Disponible dès maintenant.",
  openGraph: {
    title: "Casa Sirio — Location saisonnière à Marbella",
    description:
      "Maison jumelée avec grande terrasse et piscine à Nueva Andalucía, Marbella.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${figtree.variable} antialiased`}>
      <body className="min-h-full" style={{ fontFamily: "var(--font-figtree)" }}>
        {children}
      </body>
    </html>
  );
}
