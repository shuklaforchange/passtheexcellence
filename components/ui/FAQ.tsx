"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    no: 0,
    question: "When will the new batch start?",
    answer:
      "You can check the start dates and other new updates by clicking the Updates button on the Navbar of the website or by contacting directly to PASS The Excellence through our contact page.",
  },
  {
    no: 1,
    question: "Which level of German is needed to apply Ausbildung?",
    answer:
      "To apply for Ausbildung programs, a minimum of B1 level in German is typically required. However, some programs may require B2 or higher, depending on the field of study and the institution.",
  },
  {
    no: 2,
    question: "Where should we give our German Language exam?",
    answer:
      "You can give your German Language exam at recognized Goethe-Instituts, ÖSD, Telc, or other accredited language testing centers in Nepal or abroad.",
  },
  {
    no: 3,
    question: "How can we enroll in the online class of PASS The Excellence?",
    answer:
      "You can enroll in PASS The Excellence’s Online German Language classes by contacting us and attending a demo class. If you like the demo and wish to join our regular paid classes, you can complete the enrollment form by filling in your details, making the payment, and attaching the payment proof in the form.",
  },
  {
    no: 4,
    question: "Can we go to Germany without German language?",
    answer:
      "While it is possible to go to Germany without knowing German, it is highly recommended to have at least basic proficiency in the language. Knowing German will greatly enhance your experience, improve your job prospects, and help you integrate into the local community.",
  },
  {
    no: 5,
    question: "What is the cost to apply for Ausbildung?",
    answer:
      "The cost to apply for Ausbildung varies depending on the program and institution. Generally, there may be application fees, language course fees, and other related expenses. It is advisable to check with the specific institution or program for detailed cost information.",
  },
  {
    no: 6,
    question:
      "Does PASS The Excellence also help with processing for Ausbildung or study visa?",
    answer:
      "No, PASS The Excellence primarily focuses on providing German language classes and related support. For visa processing, it is recommended to consult with authorized visa agencies or immigration consultants.",
  },
  {
    no: 7,
    question: "Does PASS The Excellence provides physical classes ?",
    answer:
      "No, currently PASS The Excellence only provides online classes for German language learning.",
  },
  {
    no: 8,
    question: "Does PASS The Excellence provides private classes?",
    answer:
      "Yes, PASS The Excellence offers private personalize classes for students who prefer one-on-one instruction or in small groups. You can contact us to discuss your requirements and schedule private sessions. The fees for private classes may vary based on the timing and number of students.",
  },
  {
    no: 9,
    question:
      "What is the cost, time and duration of different German language classes at PASS The Excellence?",
    answer:
      "PASS The Excellence offers quality German language classes at the most affordable prices. Please refer to our Courses page for detailed information on the cost, time, and duration of each class level.",
  },
  {
    no: 10,
    question: "Is Ausbildung really free ?",
    answer:
      "Yes, Ausbildung programs in Germany are generally tuition-free. However, students may need to cover living expenses, materials, and other costs associated with their training.",
  },
  {
    no: 11,
    question: "Do we really get paid while doing Ausbildung?",
    answer:
      "Yes, students enrolled in Ausbildung programs typically receive a monthly stipend or salary from their training company. The amount varies depending on the industry and region but is intended to help cover living expenses during the training period.",
  },
  {
    no: 12,
    question: "Can we continue bachelors after Ausbildung?",
    answer:
      "Yes, after completing an Ausbildung program, students have the option to pursue further education, including bachelor's degrees. Many universities in Germany recognize the qualifications gained through Ausbildung and may offer pathways for further studies.",
  },
  {
    no: 13,
    question: "Is Ausbildung equivalent to bachelors ?",
    answer:
      "Ausbildung is a vocational training program and is not equivalent to a bachelor's degree. However, it provides practical skills and qualifications that can lead to various career opportunities. Some universities may recognize certain aspects of Ausbildung for credit towards further studies.",
  },
  {
    no: 14,
    question:
      "Is Ausbildung recognised in Nepal or other counties except in Germany?",
    answer:
      "Ausbildung qualifications are primarily recognized in Germany. However, some countries may acknowledge the skills and experience gained through Ausbildung, especially within the European Union. It is advisable to check with local authorities or educational institutions in Nepal or other countries for specific recognition policies.",
  },
  {
    no: 15,
    question: "Who are the German Language instructors at PASS The Excellence?",
    answer:
      " PASS The Excellence's has strong team of German Language instructors who are experienced and qualified in teaching German as a foreign language. Our instructors are dedicated to providing high-quality education and support to help students achieve their language learning goals. You can learn more about our instructors on the 'About Us' page of our website.",
  },
  {
    no: 16,
    question: "Can we continue bachelors after Ausbildung?",
    answer:
      "Yes, after completing an Ausbildung program, students have the option to pursue further education, including bachelor's degrees. Many universities in Germany recognize the qualifications gained through Ausbildung and may offer pathways for further studies.",
  },
  {
    no: 17,
    question:
      "If we miss the live class, do we get the recordings of the recorded class??",
    answer:
      "Yes, at PASS The Excellence, if you miss a live class, you will have access to the recorded sessions. This allows you to catch up on the material covered during the live class at your convenience. We ensure that all our students have the resources they need to succeed in their German language learning journey.",
  },
  {
    no: 18,
    question:
      "If after payment, we don't attend any classes, will we get refund ?",
    answer:
      "At PASS The Excellence, we have a strict no-refund policy once the payment has been made. We provide demo classes before enrollment to ensure that students are satisfied with the course before making a payment. We encourage students to attend the demo class to make an informed decision about joining our regular paid classes.",
  },
  {
    no: 19,
    question: "Does PASS The Excellence provide exam preparation class?",
    answer:
      "Yes, PASS The Excellence is launching exam preparation classes to help students prepare for different German Langauge level exams such as A1, A2, B1 etc. These classes will focus on exam strategies, practice tests, and targeted skill development to ensure students are well-prepared for their language proficiency exams.",
  },
  {
    no: 20,
    question:
      "Does PASS The Excellence help with securing an ausbildung contract?",
    answer:
      "PASS The Excellence primarily focuses on providing German language education and related support. While we do not directly assist with securing Ausbildung contracts, we can offer guidance on the application process and help you improve your language skills to enhance your chances of success.",
  },
  {
    no: 21,
    question:
      "Do we need to buy extra book of other educational materials after joining online classes with PASS The Excellence?",
    answer:
      "No, when you join online classes with PASS The Excellence, all necessary educational materials and resources are provided as part of the course. There is no need to purchase additional books or materials separately. Our courses are designed to be comprehensive and self-contained to support your learning journey effectively.",
  },
];

type FAQDataItem = {
  no: number;
  question: string;
  answer: string;
};

type FAQProps = {
  data: FAQDataItem[];
  title?: string;
  description?: string;
};

export default function FAQ({
  data,
  title = "Frequently Asked Questions",
  description = "Everything you need to know about our product and billing.",
}: FAQProps) {
  // Store the 'no' of the currently open item
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="bg-white dark:bg-zinc-950 py-20 px-4 transition-colors duration-300">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">{description}</p>
        </div>

        {/* Accordion Items */}
        <div className="space-y-2">
          {data.map((item) => {
            const isOpen = openId === item.no;

            return (
              <div
                key={item.no}
                className="border-b border-gray-200 dark:border-gray-800"
              >
                <button
                  className="flex w-full items-center justify-between py-6 text-left focus:outline-none group"
                  onClick={() => toggleItem(item.no)}
                >
                  <span className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="text-gray-500 dark:text-gray-400"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}