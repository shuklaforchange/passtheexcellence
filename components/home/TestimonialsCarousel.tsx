"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";

import TestimonialCard from "@/components/home/TestimonialCard";
import { TESTIMONIALS } from "@/lib/data/testimonials";

/**
 * Static row of cards laid out like Swiper's 1 / 2 / 3-per-view breakpoints.
 * It is what the server renders, so every review is in the HTML, and it holds
 * the space until the carousel takes over.
 */
function StaticRow() {
  return (
    <div className="flex gap-[30px] overflow-hidden pb-16">
      {TESTIMONIALS.map((item) => (
        <div
          key={item.index}
          className="w-full shrink-0 sm:w-[calc((100%-30px)/2)] lg:w-[calc((100%-60px)/3)]"
        >
          <TestimonialCard item={item} />
        </div>
      ))}
    </div>
  );
}

const TestimonialsSwiper = dynamic(
  () => import("@/components/home/TestimonialsSwiper"),
  { ssr: false, loading: StaticRow }
);

/**
 * Upgrades the static row to the Swiper carousel once the section comes near
 * the viewport, so Swiper is never fetched by visitors who leave before
 * scrolling this far.
 */
export default function TestimonialsCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setIsNear(true);
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative px-2 sm:px-12">
      <button
        type="button"
        aria-label="Previous testimonial"
        className="swiper-button-prev-custom absolute left-0 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 shadow-lg transition-all duration-300 hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white md:flex"
      >
        <HiArrowLeft className="h-6 w-6" aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Next testimonial"
        className="swiper-button-next-custom absolute right-0 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 shadow-lg transition-all duration-300 hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white md:flex"
      >
        <HiArrowRight className="h-6 w-6" aria-hidden />
      </button>

      {isNear ? <TestimonialsSwiper /> : <StaticRow />}
    </div>
  );
}
