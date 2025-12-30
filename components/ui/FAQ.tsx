"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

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