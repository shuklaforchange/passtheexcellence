import { ChevronDown } from "lucide-react";
import { useId } from "react";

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
 * Single-open accordion built on native <details>/<summary>.
 *
 * A server component: it ships no JavaScript. The shared `name` attribute
 * makes the browser close the other items when one opens, and the open/close
 * transition is CSS (see `.faq-item` in globals.css). Answers are always in the
 * HTML, so they match the FAQPage JSON-LD for crawlers.
 */
export default function FAQ({
  data,
  title = "Frequently Asked Questions",
  description = "Everything you need to know about our product and billing.",
}: FAQProps) {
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
          {data.map((item) => (
            <details
              key={item.no}
              name={`${baseId}-faq`}
              className="faq-item group border-b border-gray-200 dark:border-gray-800"
            >
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-6 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-medium text-gray-900 transition-colors group-hover:text-brand dark:text-white">
                  {item.question}
                </h3>
                <ChevronDown
                  size={20}
                  aria-hidden
                  className="shrink-0 text-gray-500 transition-transform duration-300 ease-in-out group-open:rotate-180 dark:text-gray-400"
                />
              </summary>
              <p className="pb-6 text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
