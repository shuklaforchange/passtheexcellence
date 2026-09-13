"use client";

import Link from "next/link";
import React, { useState, useMemo, useEffect } from "react";
import { GoArrowUpRight } from "react-icons/go";

/* ===================== TYPES ===================== */
interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  level: string;
}

interface QuizProps {
  questions: Question[];
  quizTitle: string;
  timeLimit?: number;
}

/* ===================== ICONS ===================== */
const ChevronLeft = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const RefreshCw = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </svg>
);

const CheckCircle = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="text-green-500 dark:text-green-400"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const XCircle = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="text-red-500 dark:text-red-400"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </svg>
);

const Trophy = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="text-yellow-500 mb-4"
  >
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
  </svg>
);

const Clock = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

/* ===================== COMPONENT ===================== */
const GermanQuiz: React.FC<QuizProps> = ({
  questions,
  quizTitle,
  timeLimit = 30,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit * 60);

  /* ===================== TIMER ===================== */
  useEffect(() => {
    if (isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setIsFinished(true);
          clearInterval(timer);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished]);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const isTimeCritical = timeLeft < 60;
  const currentQ = questions[currentQuestionIndex];
  const hasAnsweredCurrent = userAnswers[currentQuestionIndex] !== null;

  const score = useMemo(
    () =>
      userAnswers.reduce<number>(
        (acc, ans, i) => (ans === questions[i].correctAnswer ? acc + 1 : acc),
        0
      ),
    [userAnswers, questions]
  );

  const handleOptionSelect = (i: number) => {
    if (hasAnsweredCurrent) return;
    const next = [...userAnswers];
    next[currentQuestionIndex] = i;
    setUserAnswers(next);
  };

  const handleNext = () =>
    currentQuestionIndex < questions.length - 1
      ? setCurrentQuestionIndex((p) => p + 1)
      : setIsFinished(true);

  const handlePrev = () =>
    currentQuestionIndex > 0 && setCurrentQuestionIndex((p) => p - 1);

  const jumpToQuestion = (i: number) => setCurrentQuestionIndex(i);

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers(new Array(questions.length).fill(null));
    setTimeLeft(timeLimit * 60);
    setIsFinished(false);
  };

  const getBubbleClass = (i: number) => {
    const isCurrent = i === currentQuestionIndex;
    const ans = userAnswers[i];
    const correct = ans === questions[i].correctAnswer;

    let cls = `
      w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2
      flex items-center justify-center text-xs font-bold
      transition-all cursor-pointer
    `;

    if (isCurrent) cls += " ring-2 ring-blue-500 scale-110 ";

    if (ans !== null)
      return (
        cls +
        (correct
          ? "bg-green-500 border-green-500 text-white"
          : "bg-red-500 border-red-500 text-white")
      );

    return (
      cls +
      `
      bg-gray-100 border-gray-200 text-gray-400
      dark:bg-slate-700 dark:border-slate-600 dark:text-slate-400
      hover:border-blue-400
    `
    );
  };

  /* ===================== RESULT VIEW ===================== */
  if (isFinished) {
    const percentage = Math.round(((score ?? 0) / questions.length) * 100);
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl shadow-2xl w-full max-w-lg text-center border dark:border-slate-700">
          <Trophy />
          <h2 className="text-3xl sm:text-4xl font-bold mb-2 dark:text-white">
            {timeLeft === 0 ? "Time's Up!" : "Glückwunsch!"}
          </h2>
          <p className="text-gray-500 dark:text-slate-400 mb-8">
            You completed {quizTitle}
          </p>

          <div className="flex justify-center items-end gap-2 mb-8">
            <span className="text-6xl font-black text-blue-600">{score}</span>
            <span className="text-xl text-gray-400">/ {questions.length}</span>
          </div>

          <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-4 mb-8">
            <div
              className={`h-full rounded-full ${
                percentage >= 70 ? "bg-green-500" : "bg-orange-500"
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <button
            onClick={resetQuiz}
            className="w-full bg-gray-900 dark:bg-black text-white py-4 rounded-xl font-bold mb-4 flex items-center justify-center"
          >
            <span className="inline mr-2">
              <RefreshCw />
            </span>{" "}
            Try Again
          </button>

          <Link
            href="/study"
            className="w-full bg-gray-900 dark:bg-black text-white py-4 rounded-xl font-bold flex justify-center gap-2"
          >
            More Tests <GoArrowUpRight />
          </Link>
        </div>
      </div>
    );
  }

  /* ===================== QUIZ VIEW ===================== */
  return (
    <div className="w-full max-w-3xl mx-auto my-6 px-3 sm:px-0">
      <div className="rounded-3xl shadow-xl bg-white dark:bg-slate-900 border dark:border-slate-700 overflow-hidden">
        {/* HEADER */}
        <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-800 border-b dark:border-slate-700">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
            <div>
              {/* h2, not h1: this widget renders inside pages that already
                  have their own <h1>. Two H1s split the page's topical signal
                  and break the heading outline for screen readers. */}
              <h2 className="text-lg sm:text-xl font-bold dark:text-white">
                {quizTitle}
              </h2>
              <span className="mt-2 inline-block px-3 py-1 text-xs rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                {currentQ.level} Level
              </span>
            </div>

            <div className="flex justify-between sm:flex-col sm:items-end gap-2">
              <div
                className={`flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-mono ${
                  isTimeCritical
                    ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300"
                    : "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300"
                }`}
              >
                <Clock /> {formatTime(timeLeft)}
              </div>

              <div className="text-right">
                <div className="text-xs text-gray-400">Score</div>
                <div className="text-lg font-bold text-blue-600">{score}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => jumpToQuestion(i)}
                className={getBubbleClass(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* BODY */}
        <div className="p-4 sm:p-6">
          <h3 className="text-xl sm:text-2xl font-medium text-center mb-8 dark:text-white">
            {currentQ.question}
          </h3>

          <div className="grid gap-3">
            {currentQ.options.map((opt, i) => {
              const selected = userAnswers[currentQuestionIndex] === i;
              const correct = i === currentQ.correctAnswer;

              let optionClass = `
                flex items-center p-4 rounded-xl border-2 transition
                dark:border-slate-700
              `;
              let circleClass = `
                w-6 h-6 mr-4 rounded-full border-2 flex items-center justify-center text-xs font-bold
              `;

              if (hasAnsweredCurrent) {
                if (correct) {
                  optionClass +=
                    " bg-green-50 dark:bg-green-900/30 border-green-500 text-green-800 dark:text-green-300";
                  circleClass += " bg-green-500 text-white border-green-500";
                } else if (selected) {
                  optionClass +=
                    " bg-red-50 dark:bg-red-900/30 border-red-400 text-red-800 dark:text-red-300";
                  circleClass += " bg-red-400 text-white border-red-400";
                } else {
                  optionClass += " opacity-50";
                }
              } else {
                optionClass += " hover:bg-blue-50 dark:hover:bg-blue-900/30";
              }

              return (
                <button
                  key={i}
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleOptionSelect(i)}
                  className={optionClass}
                >
                  <span className={circleClass}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1 text-left dark:text-slate-200">
                    {opt}
                  </span>
                  {hasAnsweredCurrent && correct && <CheckCircle />}
                  {hasAnsweredCurrent && selected && !correct && <XCircle />}
                </button>
              );
            })}
          </div>

          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
              className="
      flex items-center gap-2
      px-5 py-2 rounded-lg
      disabled:opacity-50
    "
            >
              <ChevronLeft />
              <span>Prev</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!hasAnsweredCurrent}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-50">
              <span>
                {currentQuestionIndex === questions.length - 1
                  ? "Finish"
                  : "Next"}
              </span>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GermanQuiz;
