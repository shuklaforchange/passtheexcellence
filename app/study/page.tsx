"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { FaBookOpen } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";
import FAQ from "@/components/ui/FAQ";
const studyFaqs = [
  {
    no: 1,
    question: "Can we go to Germany without German language?",
    answer:
      "While it is possible to go to Germany without knowing German, it is highly recommended to have at least basic proficiency in the language. Knowing German will greatly enhance your experience, improve your job prospects, and help you integrate into the local community.",
  },
  {
    no: 2,
    question: "What is the cost to apply for Ausbildung?",
    answer:
      "Applying for an Ausbildung program is generally free. There is no application fee when you apply directly to companies, and Ausbildung training itself does not require tuition fees. In fact, companies provide a monthly stipend (salary) during the training period. However, candidates may need to cover personal expenses such as language courses, document preparation, visa fees, and travel costs, if applicable.",
  },
  {
    no: 3,
    question:
      "Does PASS The Excellence also help with processing for Ausbildung or study visa?",
    answer:
      "No, PASS The Excellence primarily focuses on providing German language classes and related support but we also conduct free webinars on Ausbildung and study opportunities in Germany.",
  },
  {
    no: 4,
    question: "Is Ausbildung really free ?",
    answer:
      "Yes, Ausbildung programs in Germany are generally tuition-free. However, students may need to cover living expenses, materials, and other costs associated with their training.",
  },
  {
    no: 5,
    question: "Do we really get paid while doing Ausbildung?",
    answer:
      "Yes, students enrolled in Ausbildung programs typically receive a monthly stipend or salary from their training company. The amount varies depending on the industry and region but is intended to help cover living expenses during the training period.",
  },
  {
    no: 6,
    question: "Can we continue bachelors after Ausbildung?",
    answer:
      "Yes, after completing an Ausbildung program, students have the option to pursue further education, including bachelor's degrees. Many universities in Germany recognize the qualifications gained through Ausbildung and may offer pathways for further studies. Sometimes, additional qualifications or bridging courses may be required to meet university admission criteria.",
  },
  {
    no: 7,
    question: "Is Ausbildung equivalent to bachelors ?",
    answer:
      "Ausbildung is a vocational training program and is not equivalent to a bachelor's degree. However, it provides practical skills and qualifications that can lead to various career opportunities. Some universities may recognize certain aspects of Ausbildung for credit towards further studies.",
  },
  {
    no: 8,
    question:
      "Is Ausbildung recognised in Nepal or other counties except in Germany?",
    answer:
      "Ausbildung qualifications are primarily recognized in Germany. However, some countries may acknowledge the skills and experience gained through Ausbildung, especially within the European Union. It is advisable to check with local authorities or educational institutions in Nepal or other countries for specific recognition policies.",
  },

  {
    no: 10,
    question:
      "If after payment, we don't attend any classes, will we get refund ?",
    answer:
      "At PASS The Excellence, we have a strict no-refund policy once the payment has been made. We provide demo classes before enrollment to ensure that students are satisfied with the course before making a payment. We encourage students to attend the demo class to make an informed decision about joining our regular paid classes.",
  },

  {
    no: 11,
    question:
      "Does PASS The Excellence help with securing an ausbildung contract?",
    answer:
      "PASS The Excellence primarily focuses on providing German language education and related support. While we do not directly assist with securing Ausbildung contracts, we can offer guidance on the application process and help you improve your language skills to enhance your chances of success.",
  },
  {
    no: 12,
    question:
      "Do we need to buy extra book or other educational materials after joining online classes with PASS The Excellence?",
    answer:
      "No, when you join online classes with PASS The Excellence, all necessary educational materials and resources are provided as part of the course. There is no need to purchase additional books or materials separately. Our courses are designed to be comprehensive and self-contained to support your learning journey effectively.",
  },
];

// const studyResources = [
//   {
//     category: "Grammar Guides",
//     icon: "📖",
//     items: [
//       {
//         title: "German Sentence Structure",
//         level: "Beginner",
//         duration: "15 min",
//         free: true,
//       },
//       {
//         title: "Verb Conjugation Mastery",
//         level: "Beginner",
//         duration: "20 min",
//         free: true,
//       },
//       {
//         title: "Der, Die, Das - Article Guide",
//         level: "Beginner",
//         duration: "25 min",
//         free: true,
//       },
//       {
//         title: "German Cases Explained",
//         level: "Intermediate",
//         duration: "30 min",
//         free: false,
//       },
//       {
//         title: "Passive Voice in German",
//         level: "Advanced",
//         duration: "35 min",
//         free: false,
//       },
//     ],
//   },
//   {
//     category: "Vocabulary Sets",
//     icon: "📚",
//     items: [
//       {
//         title: "500 Most Common Words",
//         level: "Beginner",
//         duration: "Flashcards",
//         free: true,
//       },
//       {
//         title: "Daily Conversation Phrases",
//         level: "Beginner",
//         duration: "100+ phrases",
//         free: true,
//       },
//       {
//         title: "Business German Vocabulary",
//         level: "Intermediate",
//         duration: "200+ words",
//         free: false,
//       },
//       {
//         title: "Medical German Terms",
//         level: "Advanced",
//         duration: "300+ terms",
//         free: false,
//       },
//     ],
//   },
// ];
const practiceTests = [
  {
    title: "A1 Level Test",
    level: "Beginner",
    duration: "30 min",
    link: "/quiz/a1-level-test",
    noOfQuestions: "25 Questions",
  },
  {
    title: "A2 Level Test",
    level: "Elementary",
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
    level: "Upper-Intermediate",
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
    level: "Near-Native",
    duration: "30 min",
    link: "/quiz/c2-level-test",
    noOfQuestions: "25 Questions",
  },
  {
    title: "Practice Set 1",
    level: "Practice",
    duration: "30 min",
    link: "/quiz/practice-set-1",
    noOfQuestions: "25 Questions",
  },
  {
    title: "Practice Set 2",
    level: "Practice",
    duration: "30 min",
    link: "/quiz/practice-set-2",
    noOfQuestions: "25 Questions",
  },
  {
    title: "Practice Set 3",
    level: "Practice",
    duration: "30 min",
    link: "/quiz/practice-set-3",
    noOfQuestions: "25 Questions",
  },
  {
    title: "Practice Set 4",
    level: "Practice",
    duration: "30 min",
    link: "/quiz/practice-set-4",
    noOfQuestions: "25 Questions",
  },
];

const studyTips = [
  {
    title: "Study Daily, Even If Just 15 Minutes",
    description:
      "Consistency beats intensity. Short daily sessions are more effective than long irregular ones.",
    icon: "⏰",
  },
  {
    title: "Immerse Yourself in German",
    description:
      "Change your phone language, watch German shows, listen to German music and podcasts.",
    icon: "🎬",
  },
  {
    title: "Practice Speaking From Day One",
    description:
      "Don't wait until you're 'ready'. Start speaking German immediately, even with mistakes.",
    icon: "🗣️",
  },
  {
    title: "Use Spaced Repetition",
    description:
      "Review vocabulary at increasing intervals to move words into long-term memory.",
    icon: "🔄",
  },
  {
    title: "Focus on High-Frequency Words",
    description:
      "The 1000 most common words cover 80% of everyday German conversation.",
    icon: "📊",
  },
  {
    title: "Make Mistakes Fearlessly",
    description:
      "Errors are part of learning. Native speakers appreciate your effort to learn their language.",
    icon: "💪",
  },
];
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
export default function Study() {
  return (
    <main className="min-h-screen pb-6">
      {/* Hero Section */}
      <section className="relative overflow-hidden mt-10 mb-8">
        <div className="relative mx-auto max-w-6xl px-4 text-center mt-25 mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-white/5 border border-white/20 backdrop-blur-md text-sm font-medium text-[#5227FF] dark:text-purple-300 shadow-sm cursor-pointer">
            <FaBookOpen className="w-4 h-4" /> Study Resources
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6  p-2 bg-gradient-to-r from-gray-900 via-[#5227FF] to-[#8A5CFF] dark:from-white dark:via-[#a68bff] dark:to-[#c4b5fd] bg-clip-text text-transparent">
            Learn German Effectively
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Access our comprehensive library of study materials, practice tests,
            and resources to accelerate your German learning journey.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        {/* test yourself */}
        <div className="text-center mb-8 border-2 border-gray-200 dark:border-gray-700 p-6 rounded-2xl bg-[#F4F5FD]  dark:bg-gray-900 shadow-sm hover:shadow-lg transition-all">
          <h2 className="text-3xl font-bold mb-10 text-gray-900 dark:text-white ">
            Test Yourself
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {practiceTests.map((test, idx) => (
              <Link
                key={idx}
                href={test.link || "/"}
                className="flex flex-col items-center justify-center bg-[#DFE9FD] dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-4 rounded-2xl mb-4 transition-all duration-300 hover:border-[#5227FF] group"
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
      </section>

      {/* Study Tips Section */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
            Tips for Effective Learning
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Follow these proven strategies to maximize your German learning
            progress.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {studyTips.map((tip, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-gradient-to-br from-[#5227FF]/5 to-[#8A5CFF]/10 dark:from-[#5227FF]/10 dark:to-[#8A5CFF]/5 border border-[#5227FF]/20 hover:border-[#5227FF]/40 transition-all duration-300"
            >
              <span className="text-4xl mb-4 block">{tip.icon}</span>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {tip.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}

      <section className="mx-auto max-w-6xl px-4 py-6">
        <FAQ
          data={studyFaqs}
          title="Course Details"
          description="Find answers to common questions about our online classes."
        />
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#5227FF] to-[#8A5CFF] p-12 text-white text-center">
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Get full access to all study materials, practice tests, and
              exclusive content with our premium membership.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/courses"
                className="px-8 py-4 bg-white text-[#5227FF] font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105"
              >
                View Courses
              </a>
              <a
                href="/contact"
                className="px-8 py-4 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
