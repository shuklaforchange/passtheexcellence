"use client";

import Image from "next/image";

export default function MissionVisionFlow() {
  return (
    <section className="relative w-full py-24 flex items-center justify-center bg-white dark:bg-black transition-colors overflow-hidden">
      <div className="relative w-full max-w-6xl h-[520px]">
        {/* ================= CENTER CIRCLE ================= */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
          <div
            className="
            w-40 h-40 rounded-full
            flex items-center justify-center
            border border-neutral-300 dark:border-neutral-600
            bg-white dark:bg-black
            shadow-[0_0_25px_rgba(168,85,247,0.35)]
            dark:shadow-[0_0_30px_rgba(168,85,247,0.55)]
            transition-shadow
          "
          >
            <Image src="/ptelogo3.png" alt="PASS The Excellence" width={80} height={80} />
          </div>
        </div>

        {/* ================= SVG ARROWS ================= */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1200 600"
          fill="none"
        >
          {/* Mission Arrow */}
          <path
            d="M600 190 C420 240, 350 310, 350 360"
            stroke="currentColor"
            strokeWidth="2"
            className="
              text-neutral-400 dark:text-neutral-600
              transition-all duration-300
              group-hover/mission:text-purple-500
              group-hover/mission:drop-shadow-[0_0_8px_rgba(168,85,247,0.9)]
            "
          />

          {/* Vision Arrow */}
          <path
            d="M600 190 C780 240, 850 310, 850 360"
            stroke="currentColor"
            strokeWidth="2"
            className="
              text-neutral-400 dark:text-neutral-600
              transition-all duration-300
              group-hover/vision:text-purple-500
              group-hover/vision:drop-shadow-[0_0_8px_rgba(168,85,247,0.9)]
            "
          />
        </svg>

        {/* ================= CARDS ================= */}
        <div
          className="
          absolute bottom-8 w-full
          flex flex-col md:flex-row
          items-center justify-between
          gap-8 px-6
        "
        >
          {/* Mission Card */}
          <div className="group/mission w-full md:w-[320px]">
            <div
              className="
              rounded-2xl p-6
              bg-white dark:bg-neutral-900
              border border-neutral-300 dark:border-neutral-700
              transition-all duration-300
              hover:border-purple-500
              hover:shadow-[0_0_30px_rgba(168,85,247,0.45)]
            "
            >
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                Our Mission
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Empower learners with accessible, high-quality education and
                mentorship that creates real-world impact.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div className="group/vision w-full md:w-[320px]">
            <div
              className="
              rounded-2xl p-6
              bg-white dark:bg-neutral-900
              border border-neutral-300 dark:border-neutral-700
              transition-all duration-300
              hover:border-purple-500
              hover:shadow-[0_0_30px_rgba(168,85,247,0.45)]
            "
            >
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                Our Vision
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Build an inclusive future where education is personalized,
                affordable, and globally accessible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
