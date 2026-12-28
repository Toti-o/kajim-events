import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguagePopup } from "@/components/LanguagePopup";
import { StickyCTA } from "@/components/StickyCTA";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import "../globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: `${site.name} | ${t("headline")}`,
    description: `${t("subline")} ${site.tagline}`,
    metadataBase: new URL("https://kajimevents.com"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        sw: "/sw",
      },
    },
    icons: {
      icon: "/logo.png",
      shortcut: "/logo.png",
      apple: "/logo.png",
    },
    openGraph: {
      title: `${site.name} | ${t("headline")}`,
      description: t("subline"),
      url: "https://kajimevents.com",
      siteName: site.name,
      locale: locale === "sw" ? "sw_KE" : "en_KE",
      type: "website",
      images: ["/og.png"],
    },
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

  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-[#0a0a0a] font-[family-name:var(--font-body)] text-[#f5f0e8] antialiased">
        <NextIntlClientProvider messages={messages}>
          <JsonLd />
          <ScrollProgress />
          <Cursor />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <LanguagePopup />
          <StickyCTA />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}