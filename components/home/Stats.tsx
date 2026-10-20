"use client";

import { useEffect, useRef, useState } from "react";

import { STATS } from "@/lib/data/stats";

/**
 * Counts up to `value` once the element scrolls into view.
 *
 * The final number is the initial state, so it is what the server renders:
 * crawlers, link previews and no-JS visitors see "500+" rather than "0+".
 * After hydration the counter drops to 0 only if it is still below the fold,
 * then animates when scrolled into view - a visitor never sees the real number
 * replaced by a zero.
 *
 * Uses a raw IntersectionObserver and requestAnimationFrame rather than
 * Framer Motion's `useInView` plus a setInterval: this band is the only thing
 * that pulled Framer Motion into the homepage bundle, and rAF also keeps the
 * animation on the compositor's clock instead of a 33ms timer.
 */
function useCountUp(value: number, durationMs = 2000) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Honour the OS reduced-motion setting: keep the final number.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyVisible =
      element.getBoundingClientRect().top < window.innerHeight;
    if (prefersReducedMotion || alreadyVisible) return;

    setCount(0);

    let frame = 0;
    let start: number | null = null;

    const step = (timestamp: number) => {
      start ??= timestamp;
      const progress = Math.min((timestamp - start) / durationMs, 1);
      // easeOutCubic - fast at first, settling gently on the final number.
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, durationMs]);

  return { ref, count };
}

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const { ref, count } = useCountUp(value);

  return (
    <span ref={ref} className="font-bold">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      className="relative w-full overflow-hidden py-12 sm:py-16 lg:py-20"
      aria-labelledby="achievements-heading"
    >
      <h2
        id="achievements-heading"
        className="mb-8 text-center text-2xl font-bold sm:text-3xl md:text-4xl"
      >
        Our Achievements
      </h2>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 gap-6 text-center sm:gap-8 lg:grid-cols-4 lg:gap-10">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="group relative rounded-3xl border border-gray-200 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="mb-2 block text-3xl font-bold text-brand sm:text-4xl lg:text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </span>
                <span
                  aria-hidden
                  className="text-sm font-medium text-gray-600 transition-colors group-hover:text-brand dark:text-gray-300 dark:group-hover:text-purple-300 sm:text-base"
                >
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
