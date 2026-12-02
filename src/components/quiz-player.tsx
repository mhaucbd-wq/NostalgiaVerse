"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Quiz } from "@/content/types";
import type { Dictionary } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";
import {
  bestScoreKey,
  getResultMessage,
  readBestScore,
  scoreQuiz,
  writeBestScore,
  type QuizAnswer,
} from "@/lib/quiz-scoring";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  ClockIcon,
  StarIcon,
  TrophyIcon,
} from "./icons";

type Stage = "intro" | "playing" | "review" | "results";

export function QuizPlayer({
  quiz,
  locale,
  dictionary,
}: {
  quiz: Quiz;
  locale: Locale;
  dictionary: Dictionary;
}) {
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    setBestScore(readBestScore(quiz.slug, window.localStorage));
  }, [quiz.slug]);

  useEffect(() => {
    if (stage !== "playing" || startedAt === null) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, startedAt]);

  const current = quiz.questions[index];
  const result = useMemo(
    () => (stage === "results" ? scoreQuiz(quiz, answers) : null),
    [answers, quiz, stage],
  );

  const start = () => {
    setAnswers([]);
    setIndex(0);
    setSelectedIndex(null);
    setStartedAt(Date.now());
    setElapsedSeconds(0);
    setStage("playing");
  };

  const submitAnswer = () => {
    if (selectedIndex === null) return;
    const answer = { questionId: current.id, selectedIndex };
    setAnswers((existing) => [
      ...existing.filter((item) => item.questionId !== current.id),
      answer,
    ]);
    setStage("review");
  };

  const next = () => {
    if (index + 1 >= quiz.questions.length) {
      const finalAnswers = [
        ...answers.filter((item) => item.questionId !== current.id),
        { questionId: current.id, selectedIndex: selectedIndex ?? -1 },
      ];
      const finalResult = scoreQuiz(quiz, finalAnswers);
      writeBestScore(quiz.slug, finalResult.percentage, window.localStorage);
      setBestScore(readBestScore(quiz.slug, window.localStorage));
      setAnswers(finalAnswers);
      setStage("results");
      return;
    }
    setIndex((value) => value + 1);
    setSelectedIndex(null);
    setStage("playing");
  };

  if (stage === "intro") {
    return (
      <div className="retro-card-sm rounded-[2rem] p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip chip-accent">
            <ClockIcon size={13} />
            {quiz.questions.length} {dictionary.common.questions}
          </span>
          <span className="chip">{quiz.category}</span>
          {bestScore !== null && (
            <span className="chip border-sage bg-sage/15 text-ink">
              <TrophyIcon size={13} />
              {dictionary.common.bestScore}: {bestScore}%
            </span>
          )}
        </div>
        <h2 className="mt-6 font-display text-3xl font-black tracking-[-0.04em] sm:text-4xl">
          {quiz.title}
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-muted">{quiz.description}</p>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            ["Answer", "Choose one answer per question."],
            ["Learn", "Every answer includes an explanation."],
            ["Keep private", "Best scores stay in this browser."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border-2 border-line bg-paper p-4">
              <p className="font-extrabold">{title}</p>
              <p className="mt-1.5 text-xs leading-5 text-muted">{text}</p>
            </div>
          ))}
        </div>
        <button type="button" onClick={start} className="retro-button mt-8">
          {dictionary.common.startQuiz}
          <ArrowRightIcon size={18} className="rtl-flip" />
        </button>
      </div>
    );
  }

  if (stage === "results" && result) {
    return (
      <div className="retro-card-sm rounded-[2rem] p-6 sm:p-9">
        <div className="text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.5rem] border-2 border-ink bg-orange/20">
            <TrophyIcon size={40} className="text-orange" />
          </span>
          <p className="section-kicker mt-6 justify-center">
            {dictionary.common.yourScore}
          </p>
          <p className="mt-4 font-display text-6xl font-black tracking-[-0.06em]">
            {result.percentage}%
          </p>
          <p className="mt-2 text-sm font-bold text-muted">
            {result.correctCount} / {result.maxScore} {dictionary.common.correct.toLowerCase()}
            {elapsedSeconds > 0 ? ` · ${Math.floor(elapsedSeconds / 60)}m ${elapsedSeconds % 60}s` : ""}
          </p>
          <h2 className="mx-auto mt-5 max-w-xl font-display text-2xl font-black tracking-tight">
            {getResultMessage(result.percentage)}
          </h2>
          {bestScore !== null && (
            <p className="mt-3 text-sm font-bold text-muted">
              {dictionary.common.bestScore}: {bestScore}%
            </p>
          )}
        </div>

        <div className="mt-8 grid gap-3">
          {quiz.questions.map((question, questionIndex) => {
            const answer = result.answers.find(
              (item) => item.questionId === question.id,
            );
            return (
              <details
                key={question.id}
                className="rounded-2xl border-2 border-line bg-paper p-4"
              >
                <summary className="flex cursor-pointer list-none items-start gap-3 font-extrabold">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                      answer?.isCorrect
                        ? "border-sage bg-sage/20 text-sage"
                        : "border-orange bg-orange/15 text-orange"
                    }`}
                  >
                    {answer?.isCorrect ? <CheckIcon size={14} /> : <CloseIcon size={14} />}
                  </span>
                  <span>
                    {questionIndex + 1}. {question.prompt}
                  </span>
                </summary>
                <div className="ms-9 mt-3 text-sm leading-6 text-muted">
                  <p>
                    <strong className="text-ink">Your answer:</strong>{" "}
                    {answer && answer.selectedIndex >= 0
                      ? question.options[answer.selectedIndex]
                      : "No answer"}
                  </p>
                  {!answer?.isCorrect && (
                    <p className="mt-1">
                      <strong className="text-ink">Correct answer:</strong>{" "}
                      {question.options[question.correctIndex]}
                    </p>
                  )}
                  <p className="mt-2">{question.explanation}</p>
                </div>
              </details>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={start} className="retro-button">
            {dictionary.common.tryAgain}
          </button>
          <Link
            href={localePath(locale, "/quizzes")}
            className="retro-button retro-button-secondary"
          >
            {dictionary.common.playAnother}
            <ArrowRightIcon size={17} className="rtl-flip" />
          </Link>
        </div>
      </div>
    );
  }

  const progress = ((index + (stage === "review" ? 1 : 0)) / quiz.questions.length) * 100;
  const answer = answers.find((item) => item.questionId === current.id);
  const shownSelection = stage === "review" ? answer?.selectedIndex : selectedIndex;
  const isCorrect = shownSelection === current.correctIndex;

  return (
    <div className="retro-card-sm rounded-[2rem] p-5 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="font-pixel text-xs font-black uppercase tracking-widest text-muted">
          {index + 1} / {quiz.questions.length}
        </p>
        <p className="inline-flex items-center gap-2 text-xs font-bold text-muted">
          <ClockIcon size={14} />
          {Math.floor(elapsedSeconds / 60)}:{String(elapsedSeconds % 60).padStart(2, "0")}
        </p>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full border-2 border-ink bg-paper">
        <div
          className="h-full bg-orange transition-[width] duration-300"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Quiz progress"
        />
      </div>

      <fieldset className="mt-8">
        <legend className="font-display text-2xl font-black leading-tight tracking-[-0.03em] sm:text-3xl">
          {current.prompt}
        </legend>
        <div className="mt-6 grid gap-3">
          {current.options.map((option, optionIndex) => {
            const selected = shownSelection === optionIndex;
            const correct = optionIndex === current.correctIndex;
            return (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 font-bold transition-colors ${
                  stage === "review" && correct
                    ? "border-sage bg-sage/15"
                    : stage === "review" && selected && !correct
                      ? "border-orange bg-orange/10"
                      : selected
                        ? "border-ink bg-lavender/20"
                        : "border-line bg-paper hover:border-ink"
                } ${stage === "review" ? "cursor-default" : ""}`}
              >
                <input
                  type="radio"
                  name={`question-${current.id}`}
                  value={optionIndex}
                  checked={selected}
                  disabled={stage === "review"}
                  onChange={() => setSelectedIndex(optionIndex)}
                  className="h-5 w-5 accent-[#ed8b4b]"
                />
                <span className="flex-1">{option}</span>
                {stage === "review" && correct && (
                  <CheckIcon size={20} className="text-sage" />
                )}
                {stage === "review" && selected && !correct && (
                  <CloseIcon size={20} className="text-orange" />
                )}
              </label>
            );
          })}
        </div>
      </fieldset>

      {stage === "review" && (
        <div
          className={`mt-6 rounded-2xl border-s-4 p-4 ${
            isCorrect ? "border-sage bg-sage/10" : "border-orange bg-orange/10"
          }`}
          role="status"
          aria-live="polite"
        >
          <p className="flex items-center gap-2 font-display text-lg font-black">
            {isCorrect ? (
              <CheckIcon size={20} className="text-sage" />
            ) : (
              <StarIcon size={20} className="text-orange" />
            )}
            {isCorrect ? dictionary.common.correct : dictionary.common.notQuite}
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">{current.explanation}</p>
        </div>
      )}

      <div className="mt-7 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            if (stage === "review") {
              setStage("playing");
              setSelectedIndex(answer?.selectedIndex ?? null);
              return;
            }
            if (index > 0) {
              setIndex((value) => value - 1);
              setSelectedIndex(
                answers.find(
                  (item) => item.questionId === quiz.questions[index - 1].id,
                )?.selectedIndex ?? null,
              );
            }
          }}
          disabled={stage === "playing" && index === 0}
          className="retro-button retro-button-ghost px-4 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeftIcon size={17} className="rtl-flip" />
          Back
        </button>
        {stage === "playing" ? (
          <button
            type="button"
            onClick={submitAnswer}
            disabled={selectedIndex === null}
            className="retro-button disabled:cursor-not-allowed disabled:opacity-45"
          >
            Check answer
            <ArrowRightIcon size={17} className="rtl-flip" />
          </button>
        ) : (
          <button type="button" onClick={next} className="retro-button">
            {index + 1 === quiz.questions.length
              ? dictionary.common.seeResults
              : dictionary.common.nextQuestion}
            <ArrowRightIcon size={17} className="rtl-flip" />
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {stage === "review" ? (isCorrect ? "Correct answer" : "Incorrect answer") : ""}
      </p>
      <span className="hidden" data-best-score-key={bestScoreKey(quiz.slug)} />
    </div>
  );
}