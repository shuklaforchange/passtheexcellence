import React, { useState, useEffect } from "react";

// Define the structure of our Question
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
}

const GermanQuiz: React.FC<QuizProps> = ({ questions, quizTitle }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswerClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowScore(true);
    }
  };

  const progressPercentage = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto my-10 p-6 bg-white rounded-2xl shadow-xl border-t-8 border-blue-500">
      {showScore ? (
        <div className="text-center py-10">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Quiz Abgeschlossen! 🎉
          </h2>
          <p className="text-xl mb-6 text-gray-600">
            You scored <span className="font-bold text-blue-600">{score}</span>{" "}
            out of {questions.length}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          {/* Header & Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">
                {quizTitle}
              </span>
              <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded">
                Level: {questions[currentQuestion].level}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <p className="text-right text-xs mt-2 text-gray-400">
              Frage {currentQuestion + 1} von {questions.length}
            </p>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h3 className="text-2xl font-medium text-gray-800 leading-snug">
              {questions[currentQuestion].question}
            </h3>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                disabled={isAnswered}
                onClick={() => handleAnswerClick(index)}
                className={`p-4 text-left rounded-xl border-2 transition-all duration-200 
                  ${
                    !isAnswered
                      ? "border-gray-100 text-gray-900 dark:text-white hover:border-blue-400 hover:bg-blue-50"
                      : index === questions[currentQuestion].correctAnswer
                      ? "border-green-500 bg-green-50 text-green-700"
                      : selectedOption === index
                      ? "border-red-500 bg-red-50 text-red-700"
                      : "border-gray-100 opacity-50"
                  }
                `}
              >
                <div className="flex items-center">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 mr-3 text-sm font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </div>
              </button>
            ))}
          </div>

          {/* Next Button */}
          {isAnswered && (
            <button
              onClick={handleNextQuestion}
              className="w-full bg-gray-800 hover:bg-black text-white font-bold py-4 rounded-xl transition-all shadow-lg"
            >
              {currentQuestion + 1 === questions.length
                ? "Show Results"
                : "Next Question →"}
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default GermanQuiz;
