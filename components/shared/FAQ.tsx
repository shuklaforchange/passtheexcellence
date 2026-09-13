"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

export type FAQDataItem = {
  no: number;
  question: string;
  answer: string;
};

type FAQProps = {
  data: readonly FAQDataItem[];
  title?: string;
  description?: string;
};

/**
 * Accessible single-open accordion.
 *
 * Rebuilt without Framer Motion: the open/close transition is a CSS grid-rows
 * animation, which costs no JavaScript and interpolates height without the
 * layout thrash of animating `height: auto`.
 *
 * Each trigger carries aria-expanded and aria-controls, and the panel is
 * labelled by its trigger - the previous version had neither, and also set
 * `focus:outline-none` with no replacement, hiding keyboard focus entirely.
 */
export default function FAQ({
  data,
  title = "Frequently Asked Questions",
  description = "Everything you need to know about our product and billing.",
}: FAQProps) {
  const [openId, setOpenId] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section
      className="bg-white px-4 py-12 transition-colors duration-300 dark:bg-zinc-950"
      aria-labelledby={`${baseId}-title`}
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h2
            id={`${baseId}-title`}
            className="mb-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl"
          >
            {title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">{description}</p>
        </div>

        <div className="space-y-2">
          {data.map((item) => {
            const isOpen = openId === item.no;
            const triggerId = `${baseId}-trigger-${item.no}`;
            const panelId = `${baseId}-panel-${item.no}`;

            return (
              <div
                key={item.no}
                className="border-b border-gray-200 dark:border-gray-800"
              >
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.no)}
                    className="group flex w-full items-center justify-between gap-4 py-6 text-left"
                  >
                    <span className="text-lg font-medium text-gray-900 transition-colors group-hover:text-brand dark:text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden
                      className={`shrink-0 text-gray-500 transition-transform duration-300 ease-in-out dark:text-gray-400 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                {/*
                  grid-rows 0fr -> 1fr animates to the content's natural height
                  without measuring it in JavaScript.
                */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  // `inert`, not `hidden`: display:none would cancel the
                  // transition, while inert still removes the collapsed panel
                  // from the tab order and the accessibility tree.
                  inert={!isOpen}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-base leading-relaxed text-gray-600 dark:text-gray-400">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
