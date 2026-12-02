"use client";

import { useEffect } from "react";
import { localeMeta, type Locale } from "@/i18n/config";

export function LocaleAttributes({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = localeMeta[locale].intl;
    document.documentElement.dir = localeMeta[locale].dir;
  }, [locale]);
  return null;
}