import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { Clock } from "lucide-react";

const practiceTests = [
  {
    title: "A1 Mock Exam",
    level: "Beginner",
    duration: "30 min",
    link: "/quiz/a1-level-test",
    noOfQuestions: "25 Questions",
  },
  {
    title: "A2 Level Test",
    level: "Beginner",
    duration: "30 min",
    link: "/quiz/a2-level-test",
    noOfQuestions: "25 Questions",
  },
  {
    title: "B1 Level Test",
    level: "Intermediate",
    duration: "30 min",
    link: "/quiz/b1-level-test",
    noOfQuestions: "25 Questions",
  },
  {
    title: "B2 Level Test",
    level: "Intermediate",
    duration: "30 min",
    link: "/quiz/b2-level-test",
    noOfQuestions: "25 Questions",
  },
  {
    title: "C1 Level Test",
    level: "Advanced",
    duration: "30 min",
    link: "/quiz/c1-level-quiz",
    noOfQuestions: "25 Questions",
  },
  {
    title: "C2 Level Test",
    level: "Advanced",
    duration: "30 min",
    link: "/quiz/c2-level-test",
    noOfQuestions: "25 Questions",
  },
  {
    title: "Practice Set 1",
    level: "Advanced",
    duration: "30 min",
    link: "/quiz/practice-set-1",
    noOfQuestions: "25 Questions",
  },
  {
    title: "Practice Set 2",
    level: "Advanced",
    duration: "30 min",
    link: "/quiz/practice-set-2",
    noOfQuestions: "25 Questions",
  },
  {
    title: "Practice Set 3",
    level: "Advanced",
    duration: "30 min",
    link: "/quiz/practice-set-3",
    noOfQuestions: "25 Questions",
  },
  {
    title: "Practice Set 4",
    level: "Advanced",
    duration: "30 min",
    link: "/quiz/practice-set-4",
    noOfQuestions: "25 Questions",
  },
];

export default function QuizPage() {
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center mb-8 text-gray-900 dark:text-white tracking-tight">
          Choose Your Quiz
        </h1>
        <p className="text-center text-gray-500 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Select a quiz below to test your German skills. Each quiz is designed
          for a specific level or practice set. Good luck!
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {practiceTests.map((test, idx) => (
            <Link
              key={idx}
              href={test.link || "/"}
              className="flex flex-col items-center justify-center bg-gray-200 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-4 rounded-2xl mb-4 transition-all duration-300 hover:border-[#5227FF] group"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {test.title}
              </h3>
              <div className="flex items-start justify-between mb-4">
                <span className="px-3 py-1 text-sm font-semibold rounded-lg bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  {test.noOfQuestions || "25 Questions"}
                </span>
              </div>

              <div className="flex items-center gap-2 px-3 py-1 rounded-lg font-mono font-bold text-sm transition-colors duration-50 bg-gray-100 text-gray-600 border border-gray-200">
                <Clock />
                <span>{test.duration}</span>
              </div>

              <div className="w-full py-2.5 rounded-xl flex items-center justify-center font-bold  group-hover:text-[#5227FF] group-hover:translate-x-1 mt-4 transition-all duration-300">
                <span>Start Test</span>
                <span className="group-hover:-translate-y-1 group-hover:translate-x-1 ml-2 transition-transform duration-400">
                  <GoArrowUpRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
