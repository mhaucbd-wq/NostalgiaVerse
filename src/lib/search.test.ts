import { describe, expect, it } from "vitest";
import { normalizeSearch, searchContent } from "./search";

describe("search", () => {
  it("normalises punctuation and case", () => {
    expect(normalizeSearch("  Pen—Fight!  ")).toBe("pen fight");
  });

  it("finds a game by title", () => {
    const results = searchContent("Pen Fight");
    expect(results.some((result) => result.href === "/games/pen-fight")).toBe(true);
  });

  it("finds country-specific cultural content", () => {
    const results = searchContent("kanamachi");
    expect(results.some((result) => result.countryCode === "BD")).toBe(true);
  });

  it("filters by country and type", () => {
    const results = searchContent("gilli", {
      countryCode: "PK",
      type: "article",
    });
    expect(results.length).toBeGreaterThan(0);
    for (const result of results) {
      expect(result.countryCode).toBe("PK");
      expect(result.type).toBe("article");
    }
  });

  it("returns an empty list for nonsense", () => {
    expect(searchContent("zzzz-not-a-real-memory-zzzz")).toEqual([]);
  });
});
