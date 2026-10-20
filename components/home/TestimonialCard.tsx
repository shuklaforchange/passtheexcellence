import { FaQuoteLeft } from "react-icons/fa";

import type { Testimonial } from "@/lib/data/testimonials";

/**
 * One testimonial card. Shared by the static row that renders first and the
 * Swiper carousel that replaces it, so the two cannot drift apart visually.
 */
export default function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="group flex h-full flex-col rounded-[2rem] border border-gray-200 bg-white py-8 pl-8 pr-4 shadow-lg transition-all duration-500 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-6">
        <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand transition-transform duration-300 group-hover:scale-110">
          <FaQuoteLeft className="text-xl" aria-hidden />
        </span>

        <blockquote className="custom-scrollbar mb-6 max-h-[200px] flex-grow overflow-y-auto pr-2 leading-relaxed text-gray-600 dark:text-gray-300">
          {item.text}
        </blockquote>
      </div>

      <figcaption className="mt-auto flex items-center gap-4 border-t border-gray-100 pt-6 dark:border-gray-800">
        <span aria-hidden className="h-12 w-12 rounded-full bg-brand p-[2px]">
          <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white text-lg font-bold text-brand dark:bg-gray-900">
            {item.name.charAt(0)}
          </span>
        </span>
        <span>
          <span className="block font-bold text-gray-900 transition-colors group-hover:text-brand dark:text-white">
            {item.name}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Student
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
