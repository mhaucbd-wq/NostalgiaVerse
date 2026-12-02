import { cache } from "react";
import type { Locale } from "./config";
import { defaultLocale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

function merge<T>(base: T, override: DeepPartial<T>): T {
  const output: Record<string, unknown> = {
    ...(base as Record<string, unknown>),
  };
  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue;
    const current = output[key];
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      current &&
      typeof current === "object" &&
      !Array.isArray(current)
    ) {
      output[key] = merge(current, value);
    } else {
      output[key] = value;
    }
  }
  return output as T;
}

const loaders: Record<Locale, () => Promise<DeepPartial<Dictionary>>> = {
  en: async () => en,
  bn: async () => (await import("./dictionaries/bn")).default,
  hi: async () => (await import("./dictionaries/hi")).default,
  ur: async () => (await import("./dictionaries/ur")).default,
  es: async () => (await import("./dictionaries/es")).default,
  "zh-CN": async () => (await import("./dictionaries/zh-CN")).default,
};

export const getDictionary = cache(async (locale: Locale): Promise<Dictionary> => {
  const overrides = await loaders[locale]();
  return locale === defaultLocale ? en : merge(en, overrides);
});

export type { Dictionary };
export type { Locale };