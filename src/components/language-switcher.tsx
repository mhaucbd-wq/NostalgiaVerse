"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import {
  isLocale,
  localeMeta,
  locales,
  stripLocale,
  type Locale,
} from "@/i18n/config";
import { GlobeIcon } from "./icons";

export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  const changeLanguage = (nextLocale: string) => {
    if (!isLocale(nextLocale) || nextLocale === locale) return;
    const path = stripLocale(pathname);
    const suffix = path === "/" ? "" : path;
    document.cookie = `nostalgiaverse-locale=${nextLocale};path=/;max-age=31536000;samesite=lax`;
    startTransition(() => {
      router.push(`/${nextLocale}${suffix}`);
      router.refresh();
    });
  };

  return (
    <label className="relative inline-flex h-10 items-center gap-1.5 rounded-xl border-2 border-line bg-card px-2.5 text-sm font-extrabold text-ink">
      <GlobeIcon size={17} className="shrink-0 text-muted" />
      <span className="sr-only">{label}</span>
      <select
        value={locale}
        disabled={pending}
        onChange={(event) => changeLanguage(event.target.value)}
        className="max-w-[7.4rem] cursor-pointer appearance-none bg-transparent pe-1 outline-none disabled:opacity-60"
        aria-label={label}
      >
        {locales.map((item) => (
          <option key={item} value={item}>
            {localeMeta[item].nativeName}
          </option>
        ))}
      </select>
    </label>
  );
}

export function FooterLanguageLinks({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const path = stripLocale(pathname);
  const suffix = path === "/" ? "" : path;

  return (
    <div>
      <p className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-muted">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {locales.map((item) => (
          <a
            key={item}
            href={`/${item}${suffix}`}
            hrefLang={localeMeta[item].intl}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold ${
              item === locale
                ? "border-ink bg-ink text-paper"
                : "border-line text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {localeMeta[item].nativeName}
          </a>
        ))}
      </div>
    </div>
  );
}