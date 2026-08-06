import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Figtree } from "next/font/google";
import { routing } from "@/i18n/routing";
import "../globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const meta: Record<string, { title: string; description: string }> = {
    en: {
      title: "Casa Sirio — Seasonal Rental in Marbella",
      description:
        "Townhouse with large rooftop terrace and pool in a private residence in Nueva Andalucía, Marbella. 3 bedrooms, 5 guests. Available now.",
    },
    fr: {
      title: "Casa Sirio — Location saisonnière à Marbella",
      description:
        "Maison jumelée avec grande terrasse et piscine dans une résidence privée à Nueva Andalucía, Marbella. 3 chambres, 5 voyageurs.",
    },
    es: {
      title: "Casa Sirio — Alquiler vacacional en Marbella",
      description:
        "Adosado con gran terraza en la azotea y piscina en residencia privada en Nueva Andalucía, Marbella. 3 dormitorios, 5 huéspedes.",
    },
    de: {
      title: "Casa Sirio — Ferienvermietung in Marbella",
      description:
        "Reihenhaus mit großer Dachterrasse und Pool in privater Wohnanlage in Nueva Andalucía, Marbella. 3 Schlafzimmer, 5 Gäste.",
    },
  };
  const m = meta[locale] || meta.en;
  return {
    title: m.title,
    description: m.description,
    openGraph: { title: m.title, description: m.description, type: "website" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${figtree.variable} antialiased`}>
      <body
        className="min-h-full"
        style={{ fontFamily: "var(--font-figtree)" }}
      >
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
