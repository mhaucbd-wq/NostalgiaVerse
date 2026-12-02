import { describe, expect, it } from "vitest";
import {
  formatDate,
  formatNumber,
  isLocale,
  localeMeta,
  localePath,
  locales,
  stripLocale,
} from "./config";
import { getDictionary } from "./index";

describe("internationalisation", () => {
  it("supports the six launch locales", () => {
    expect(locales).toEqual(["en", "bn", "hi", "ur", "es", "zh-CN"]);
    for (const locale of locales) expect(isLocale(locale)).toBe(true);
  });

  it("marks Urdu as RTL", () => {
    expect(localeMeta.ur.dir).toBe("rtl");
    expect(localeMeta.en.dir).toBe("ltr");
  });

  it("builds and strips locale paths", () => {
    expect(localePath("bn", "/library")).toBe("/bn/library");
    expect(localePath("en", "/")).toBe("/en");
    expect(stripLocale("/ur/countries/pakistan")).toBe("/countries/pakistan");
    expect(stripLocale("/en")).toBe("/");
  });

  it("loads complete dictionaries with fallback", async () => {
    for (const locale of locales) {
      const dictionary = await getDictionary(locale);
      expect(dictionary.nav.home.length).toBeGreaterThan(0);
      expect(dictionary.home.heroTitle.length).toBeGreaterThan(0);
      expect(dictionary.common.search.length).toBeGreaterThan(0);
    }
  });

  it("formats locale-aware numbers and dates", () => {
    expect(formatNumber(12345, "en")).toBe("12,345");
    expect(formatDate("2000-01-02", "en")).toContain("2000");
  });
});
