import React, { useState } from "react";
import Image from "next/image";

const MissionVision = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section
      className="w-full max-w-5xl mx-auto mb-16 px-4"
      aria-labelledby="mission-vision-heading"
    >
      {/* Visually hidden: gives the Mission and Vision h3s a parent heading in
          the page outline without changing the design. */}
      <h2 id="mission-vision-heading" className="sr-only">
        Our Mission and Vision
      </h2>
      <div className="flex flex-col items-center gap-8">
        {/* Logo */}
        <div
          className="
            w-45 h-45 sm:w-32 sm:h-32 md:w-40 md:h-40
            rounded-full flex items-center justify-center
            border border-neutral-300 dark:border-neutral-600
            bg-white dark:bg-black
            shadow-[0_0_25px_rgba(168,85,247,0.35)]
            dark:shadow-[0_0_30px_rgba(168,85,247,0.55)]
          "
        >
          <Image
            src="/ptelogo3.png"
            alt="PASS The Excellence"
            width={150}
            height={120}
            className="rounded-full transition-transform duration-500 hover:scale-110"
          />
        </div>

        {/* Desktop Connector */}
        <div className="hidden md:block w-full h-24 relative">
          <svg className="w-full h-full" viewBox="0 0 800 100" fill="none">
            <path
              d="M 400 0 L 400 40 Q 400 60 380 60 L 220 60 Q 200 60 200 80 L 200 100"
              className={`transition-all duration-500 ${
                hoveredCard === "mission"
                  ? "stroke-blue-500 [filter:drop-shadow(0_0_8px_rgba(59,130,246,0.8))]"
                  : "stroke-slate-300 dark:stroke-slate-700"
              }`}
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 400 0 L 400 40 Q 400 60 420 60 L 580 60 Q 600 60 600 80 L 600 100"
              className={`transition-all duration-500 ${
                hoveredCard === "vision"
                  ? "stroke-blue-500 [filter:drop-shadow(0_0_8px_rgba(59,130,246,0.8))]"
                  : "stroke-slate-300 dark:stroke-slate-700"
              }`}
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 w-full items-stretch">
          {/* Mission */}
          <div
            onMouseEnter={() => setHoveredCard("mission")}
            onMouseLeave={() => setHoveredCard(null)}
            className={`mx-auto md:mx-0 max-w-md md:max-w-none flex-1
              p-5 sm:p-6 md:p-8 rounded-2xl border-2 transition-all duration-500
              ${
                hoveredCard === "mission"
                  ? "bg-white dark:bg-slate-800 border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.4)] md:scale-[1.02]"
                  : "bg-white/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700"
              }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-3 text-slate-800 dark:text-white">
              Our Mission
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Our mission at PASS The Excellence is to provide quality,
              affordable, and effective German language education with all
              required materials, helping students achieve their dreams of
              studying, working, or pursuing Ausbildung in Germany.
            </p>
          </div>

          {/* Vision */}
          <div
            onMouseEnter={() => setHoveredCard("vision")}
            onMouseLeave={() => setHoveredCard(null)}
            className={`mx-auto md:mx-0 max-w-md md:max-w-none flex-1
              p-5 sm:p-6 md:p-8 rounded-2xl border-2 transition-all duration-500
              ${
                hoveredCard === "vision"
                  ? "bg-white dark:bg-slate-800 border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.4)] md:scale-[1.02]"
                  : "bg-white/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700"
              }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-3 text-slate-800 dark:text-white">
              Our Vision
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              To make quality German education accessible to every Nepali
              student worldwide and become a one-stop solution for German exams,
              Ausbildung contracts, study pathways, and job opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
