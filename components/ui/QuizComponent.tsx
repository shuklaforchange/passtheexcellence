"use client";

import Link from "next/link";
import React, { useState, useMemo, useEffect } from "react";
import { GoArrowUpRight } from "react-icons/go";

// --- Interfaces ---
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
  timeLimit?: number; // New optional prop in minutes
}

// --- Icons ---
const ChevronLeft = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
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
    strokeLinecap="round"
    strokeLinejoin="round"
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
    strokeLinecap="round"
    strokeLinejoin="round"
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
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-green-500"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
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
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-red-500"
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
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-yellow-500 mb-4"
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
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
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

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
  const [timeLeft, setTimeLeft] = useState(timeLimit * 60); // Convert minutes to seconds

  // --- Timer Logic ---
  useEffect(() => {
    if (isFinished) return;

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerId);
          setIsFinished(true); // Auto-finish when time runs out
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isFinished]);

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Determine timer color (Red if less than 60 seconds)
  const isTimeCritical = timeLeft < 60;

  // --- Score Logic ---
  const currentQ = questions[currentQuestionIndex];
  const hasAnsweredCurrent = userAnswers[currentQuestionIndex] !== null;

  const score = useMemo(() => {
    return userAnswers.reduce((acc, answer, index) => {
      if (answer === questions[index].correctAnswer) return (acc || 0) + 1;
      return acc || 0;
    }, 0) as number;
  }, [userAnswers, questions]);

  const handleOptionSelect = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const jumpToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers(new Array(questions.length).fill(null));
    setTimeLeft(timeLimit * 60); // Reset timer
    setIsFinished(false);
  };

  const getBubbleClass = (index: number) => {
    const isCurrent = index === currentQuestionIndex;
    const answer = userAnswers[index];
    const isAnswered = answer !== null;
    const isCorrect = isAnswered && answer === questions[index].correctAnswer;

    let baseClass =
      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 cursor-pointer border-2 ";

    if (isCurrent)
      baseClass += " ring-2 ring-offset-2 ring-blue-500 scale-110 ";

    if (isAnswered) {
      if (isCorrect)
        return baseClass + "bg-green-500 border-green-500 text-white";
      return baseClass + "bg-red-500 border-red-500 text-white";
    }

    if (isCurrent) return baseClass + "bg-blue-600 border-blue-600 text-white";
    return (
      baseClass +
      "bg-gray-100 border-gray-200 text-gray-400 hover:border-blue-300"
    );
  };

  // --- Result View ---
  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-[500px] flex items-center justify-center p-4">
        <div className="bg-white/90 backdrop-blur-sm p-10 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-white/20">
          <div className="flex justify-center animate-bounce">
            <Trophy />
          </div>
          <h2 className="text-4xl font-bold mb-2 text-gray-800">
            {timeLeft === 0 ? "Time's Up!" : "Glückwunsch!"}
          </h2>
          <p className="text-gray-500 mb-8">
            You have completed the {quizTitle}
          </p>

          <div className="flex justify-center items-end mb-8 space-x-2">
            <span className="text-6xl font-black text-blue-600">{score}</span>
            <span className="text-xl text-gray-400 font-medium mb-2">
              / {questions.length}
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-4 mb-8 overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ease-out ${
                percentage >= 70 ? "bg-green-500" : "bg-orange-500"
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex flex-col items-center justify-center gap-4">
            <button
              type="button"
              onClick={resetQuiz}
              className="group flex items-center justify-center gap-2 w-full
             bg-gray-900 hover:bg-black text-white
             py-4 rounded-xl font-bold
             transition-all hover:shadow-lg active:scale-95"
            >
              <span
                className="transition-transform duration-500
               group-hover:rotate-180"
              >
                <RefreshCw />
              </span>
              Try Again
            </button>

            <Link
              href="/study"
              className="group flex items-center justify-center gap-2 w-full
             bg-gray-900 hover:bg-black text-white
             py-4 rounded-xl font-bold
             transition-all hover:shadow-lg active:scale-95"
            >
              <span className="group-hover:translate-x-1 transition-transform duration-300 ease-out">
                More Tests
              </span>
              <GoArrowUpRight
                className="transition-transform duration-300 ease-out
               group-hover:-translate-y-2
               group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // --- Quiz View ---
  return (
    <div className="w-full max-w-3xl mx-auto my-8 font-sans">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header Section */}
        <div className="bg-slate-50 p-6 border-b border-gray-100">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight">
                {quizTitle}
              </h1>
              <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold uppercase rounded-full tracking-wide">
                {currentQ.level} Level
              </span>
            </div>

            {/* Timer & Score Display */}
            <div className="flex flex-col items-end gap-2">
              <div
                className={`flex items-center gap-2 px-3 py-1 rounded-lg font-mono font-bold text-sm transition-colors duration-500
                ${
                  isTimeCritical
                    ? "bg-red-100 text-red-600 animate-pulse border border-red-200"
                    : "bg-gray-100 text-gray-600 border border-gray-200"
                }`}
              >
                <Clock />
                <span>{formatTime(timeLeft)}</span>
              </div>
              <div className="text-right">
                <div className="text-xs font-medium text-gray-400 uppercase">
                  Score
                </div>
                <div className="text-xl font-bold text-blue-600 leading-none">
                  {score}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Grid */}
          <div className="flex flex-wrap gap-2 justify-center">
            {questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => jumpToQuestion(idx)}
                className={getBubbleClass(idx)}
                title={`Go to Question ${idx + 1}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Body Section */}
        <div className="p-6 md:p-8">
          <div className="min-h-[100px] flex items-center justify-center text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-medium text-slate-800 leading-snug">
              {currentQ.question}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3 mb-10">
            {currentQ.options.map((option, idx) => {
              const isSelected = userAnswers[currentQuestionIndex] === idx;
              const isCorrect = idx === currentQ.correctAnswer;

              let optionClass =
                "group relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ";
              let circleClass =
                "w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center text-[10px] font-bold transition-colors ";

              if (hasAnsweredCurrent) {
                if (isCorrect) {
                  optionClass += "border-green-500 bg-green-50 text-green-800";
                  circleClass += "border-green-500 bg-green-500 text-white";
                } else if (isSelected) {
                  optionClass +=
                    "border-red-300 bg-red-50 text-red-800 opacity-80";
                  circleClass += "border-red-400 bg-red-400 text-white";
                } else {
                  optionClass += "border-gray-100 opacity-50";
                  circleClass += "border-gray-300 text-gray-400";
                }
              } else {
                optionClass +=
                  "border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700";
                circleClass +=
                  "border-gray-300 group-hover:border-blue-400 text-gray-500";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={hasAnsweredCurrent}
                  className={optionClass}
                >
                  <span className={circleClass}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 text-left font-medium text-lg">
                    {option}
                  </span>
                  {hasAnsweredCurrent && isCorrect && (
                    <span className="animate-in fade-in zoom-in">
                      <CheckCircle />
                    </span>
                  )}
                  {hasAnsweredCurrent && isSelected && !isCorrect && (
                    <span className="animate-in fade-in zoom-in">
                      <XCircle />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex justify-between items-center pt-6 border-t border-gray-100">
            <button
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all
                ${
                  currentQuestionIndex === 0
                    ? "text-gray-300 cursor-not-allowed"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
            >
              <ChevronLeft /> Previous
            </button>

            <button
              onClick={handleNext}
              disabled={!hasAnsweredCurrent}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold shadow-lg transition-all transform active:scale-95
                ${
                  !hasAnsweredCurrent
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-blue-200"
                }`}
            >
              {currentQuestionIndex === questions.length - 1
                ? "Finish Quiz"
                : "Next"}
              {currentQuestionIndex !== questions.length - 1 && (
                <ChevronRight />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GermanQuiz;
