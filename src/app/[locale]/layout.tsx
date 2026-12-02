import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import {
  defaultLocale,
  isLocale,
  localeMeta,
  locales,
  type Locale,
} from "@/i18n/config";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DemoNotice } from "@/components/demo-notice";
import { LocaleAttributes } from "@/components/locale-attributes";
import { themeScript } from "@/lib/site-metadata";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return {
    title: {
      default: dictionary.meta.title,
      template: "%s · NostalgiaVerse",
    },
    description: dictionary.meta.description,
    openGraph: {
      locale: localeMeta[locale].intl.replace("-", "_"),
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => localeMeta[item].intl.replace("-", "_")),
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(
          locales.map((item) => [localeMeta[item].intl, `/${item}`]),
        ),
        "x-default": `/${defaultLocale}`,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);

  return (
    <html lang={localeMeta[locale].intl} dir={localeMeta[locale].dir} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
      <LocaleAttributes locale={locale} />
      <a href="#main-content" className="skip-link">
        {dictionary.common.skipToContent}
      </a>
      <Header locale={locale} dictionary={dictionary} />
      <DemoNotice message={dictionary.common.demoNotice} />
      <div id="main-content" tabIndex={-1}>
        {children}
      </div>
      <Footer locale={locale} dictionary={dictionary} />
      </body>
    </html>
  );
}