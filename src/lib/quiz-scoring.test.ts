import { describe, expect, it } from "vitest";
import { getQuiz } from "@/content";
import {
  bestScoreKey,
  getResultMessage,
  readBestScore,
  scoreQuiz,
  writeBestScore,
} from "./quiz-scoring";

const quiz = getQuiz("global-childhood-mix")!;

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
    clear: () => data.clear(),
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    get length() {
      return data.size;
    },
  } satisfies Storage;
}

describe("quiz scoring", () => {
  it("scores all-correct answers", () => {
    const answers = quiz.questions.map((question) => ({
      questionId: question.id,
      selectedIndex: question.correctIndex,
    }));
    const result = scoreQuiz(quiz, answers);
    expect(result.correctCount).toBe(quiz.questions.length);
    expect(result.percentage).toBe(100);
    expect(getResultMessage(result.percentage)).toContain("perfect");
  });

  it("scores incorrect and missing answers safely", () => {
    const result = scoreQuiz(quiz, [
      { questionId: quiz.questions[0].id, selectedIndex: 99 },
    ]);
    expect(result.correctCount).toBe(0);
    expect(result.percentage).toBe(0);
    expect(result.answers).toHaveLength(quiz.questions.length);
    expect(result.answers[1].selectedIndex).toBe(-1);
  });

  it("stores only the best local score", () => {
    const storage = memoryStorage();
    writeBestScore(quiz.slug, 50, storage);
    writeBestScore(quiz.slug, 80, storage);
    writeBestScore(quiz.slug, 60, storage);
    expect(readBestScore(quiz.slug, storage)).toBe(80);
    expect(storage.getItem(bestScoreKey(quiz.slug))).toBe("80");
  });

  it("handles malformed stored scores", () => {
    const storage = memoryStorage();
    storage.setItem(bestScoreKey(quiz.slug), "not-a-number");
    expect(readBestScore(quiz.slug, storage)).toBeNull();
  });
});
