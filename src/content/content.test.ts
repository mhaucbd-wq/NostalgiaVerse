import { describe, expect, it } from "vitest";
import {
  articles,
  countries,
  decadeGroups,
  decades,
  games,
  getArticle,
  getCountry,
  getDecade,
  getGame,
  getQuiz,
  memories,
  quizzes,
} from "./index";

function expectUnique(values: string[]) {
  expect(new Set(values).size).toBe(values.length);
}

describe("content graph", () => {
  it("has unique slugs for every public content type", () => {
    expectUnique(countries.map((item) => item.slug));
    expectUnique(decades.map((item) => item.slug));
    expectUnique(games.map((item) => item.slug));
    expectUnique(articles.map((item) => item.slug));
    expectUnique(memories.map((item) => item.slug));
    expectUnique(quizzes.map((item) => item.slug));
  });

  it("references valid countries, decades, games and articles", () => {
    for (const article of articles) {
      expect(getCountry(article.countryCode) ?? countries.find((c) => c.code === article.countryCode)).toBeTruthy();
      expect(getDecade(article.decadeSlug)).toBeTruthy();
      for (const slug of article.relatedGameSlugs) expect(getGame(slug)).toBeTruthy();
      for (const slug of article.relatedArticleSlugs) expect(getArticle(slug)).toBeTruthy();
    }
    for (const memory of memories) {
      expect(countries.some((country) => country.code === memory.countryCode)).toBe(true);
      expect(getDecade(memory.decadeSlug)).toBeTruthy();
    }
  });

  it("has valid quiz answers and useful explanations", () => {
    for (const quiz of quizzes) {
      expect(quiz.questions.length).toBeGreaterThanOrEqual(4);
      for (const question of quiz.questions) {
        expect(question.options.length).toBeGreaterThanOrEqual(2);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(question.options.length);
        expect(question.explanation.length).toBeGreaterThan(20);
      }
    }
  });

  it("covers every launch country and decade", () => {
    expect(countries.map((country) => country.code).sort()).toEqual(
      ["BD", "CN", "GB", "IN", "PK", "US"].sort(),
    );
    expect(decades.map((decade) => decade.slug)).toEqual([
      "1990-1994",
      "1995-1999",
      "2000-2004",
      "2005-2009",
      "2010-2014",
      "2015-2019",
    ]);
    expect(decadeGroups.map((group) => group.slug)).toEqual([
      "1990s",
      "2000s",
      "2010s",
    ]);
  });

  it("includes the required classic arcade and Pen Fight designs", () => {
    for (const slug of [
      "snake",
      "brick-breaker",
      "starlight-squadron",
      "retro-racer",
      "memory-match",
      "tic-tac-toe",
      "pen-fight",
      "marbles-garden",
      "lattu-spin",
      "hopscotch-trail",
      "carrom-courtyard",
      "lagori-tower",
      "gilli-danda-dash",
      "river-explorer",
      "boat-journey-puzzle",
      "village-life",
      "fishing-puzzle",
    ]) {
      expect(getGame(slug)).toBeTruthy();
    }
  });

  it("labels every demo memory as illustrative", () => {
    expect(memories.length).toBeGreaterThan(0);
    for (const memory of memories) expect(memory.isIllustrative).toBe(true);
  });

  it("keeps unsafe game guidance out of the design copy", () => {
    for (const game of games) {
      expect(game.safety.toLowerCase()).toMatch(/\b(no|never|not|without|fictional|digital|virtual)\b/);
      expect(game.controls.keyboard.length).toBeGreaterThan(10);
      expect(game.controls.touch.length).toBeGreaterThan(10);
      expect(game.accessibility.length).toBeGreaterThan(10);
    }
  });
});
