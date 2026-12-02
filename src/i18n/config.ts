export const locales = ["en", "bn", "hi", "ur", "es", "zh-CN"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { name: string; nativeName: string; dir: "ltr" | "rtl"; intl: string }
> = {
  en: { name: "English", nativeName: "English", dir: "ltr", intl: "en" },
  bn: { name: "Bangla", nativeName: "বাংলা", dir: "ltr", intl: "bn-BD" },
  hi: { name: "Hindi", nativeName: "हिन्दी", dir: "ltr", intl: "hi-IN" },
  ur: { name: "Urdu", nativeName: "اردو", dir: "rtl", intl: "ur-PK" },
  es: { name: "Spanish", nativeName: "Español", dir: "ltr", intl: "es" },
  "zh-CN": {
    name: "Simplified Chinese",
    nativeName: "简体中文",
    dir: "ltr",
    intl: "zh-CN",
  },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = "/") {
  const clean = path === "/" ? "" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `/${locale}${clean}`;
}

export function stripLocale(pathname: string) {
  const parts = pathname.split("/");
  if (parts.length > 1 && isLocale(parts[1])) {
    return `/${parts.slice(2).join("/")}`.replace(/\/$/, "") || "/";
  }
  return pathname;
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(localeMeta[locale].intl).format(value);
}

export function formatDate(value: Date | string, locale: Locale) {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat(localeMeta[locale].intl, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}