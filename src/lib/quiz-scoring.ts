import type { Quiz } from "@/content/types";

export interface QuizAnswer {
  questionId: string;
  selectedIndex: number;
}

export interface QuizResult {
  score: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  answers: Array<
    QuizAnswer & {
      correctIndex: number;
      isCorrect: boolean;
      explanation: string;
    }
  >;
}

export function scoreQuiz(quiz: Quiz, answers: QuizAnswer[]): QuizResult {
  const answerMap = new Map(answers.map((answer) => [answer.questionId, answer]));
  const scored = quiz.questions.map((question) => {
    const answer = answerMap.get(question.id);
    const selectedIndex = answer?.selectedIndex ?? -1;
    return {
      questionId: question.id,
      selectedIndex,
      correctIndex: question.correctIndex,
      isCorrect: selectedIndex === question.correctIndex,
      explanation: question.explanation,
    };
  });
  const correctCount = scored.filter((answer) => answer.isCorrect).length;
  const maxScore = quiz.questions.length;
  return {
    score: correctCount,
    maxScore,
    percentage: maxScore === 0 ? 0 : Math.round((correctCount / maxScore) * 100),
    correctCount,
    answers: scored,
  };
}

export function getResultMessage(percentage: number) {
  if (percentage === 100) return "A perfect memory lane!";
  if (percentage >= 80) return "You know your nostalgia.";
  if (percentage >= 60) return "A fine trip down memory lane.";
  if (percentage >= 40) return "A few familiar moments — and a few new stories.";
  return "Every answer opens a new memory to explore.";
}

export function bestScoreKey(quizSlug: string) {
  return `nostalgiaverse:quiz-best:${quizSlug}`;
}

export function readBestScore(quizSlug: string, storage?: Storage) {
  if (!storage) return null;
  const raw = storage.getItem(bestScoreKey(quizSlug));
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export function writeBestScore(
  quizSlug: string,
  percentage: number,
  storage?: Storage,
) {
  if (!storage) return;
  const current = readBestScore(quizSlug, storage);
  if (current === null || percentage > current) {
    storage.setItem(bestScoreKey(quizSlug), String(percentage));
  }
}