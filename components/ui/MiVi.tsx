import React, { useState } from "react";
import Image from "next/image";
const MissionVision = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="w-full max-w-5xl mx-auto mb-14 transition-colors duration-300 rounded-xl">
      <div className="flex flex-col items-center">
        {/* Top Circle Logo */}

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
          <Image
            src="/ptelogo3.png"
            alt="PASS The Excellence"
            width={130}
            height={100}
            className="rounded-full hover:scale-115 transition-transform duration-800"
          />
        </div>

        {/* Desktop SVG Connector Paths */}
        <div className="hidden md:block w-full h-24 relative">
          <svg
            className="w-full h-full"
            viewBox="0 0 800 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Path to Mission (Left) */}
            <path
              d="M 400 0 L 400 40 Q 400 60 380 60 L 220 60 Q 200 60 200 80 L 200 100"
              className={`stroke-2 transition-all duration-500 ${
                hoveredCard === "mission"
                  ? "stroke-blue-500 [filter:drop-shadow(0_0_8px_rgba(59,130,246,0.8))]"
                  : "stroke-slate-300 dark:stroke-slate-700"
              }`}
              strokeWidth="2"
              fill="none"
            />
            {/* Path to Vision (Right) */}
            <path
              d="M 400 0 L 400 40 Q 400 60 420 60 L 580 60 Q 600 60 600 80 L 600 100"
              className={`stroke-2 transition-all duration-500 ${
                hoveredCard === "vision"
                  ? "stroke-blue-500 [filter:drop-shadow(0_0_8px_rgba(59,130,246,0.8))]"
                  : "stroke-slate-300 dark:stroke-slate-700"
              }`}
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>

        {/* Cards Container */}
        <div className="flex flex-col md:flex-row gap-8 w-full">
          {/* Mission Card */}
          <div
            onMouseEnter={() => setHoveredCard("mission")}
            onMouseLeave={() => setHoveredCard(null)}
            className={`flex-1 p-8 rounded-2xl border-2 transition-all duration-500 cursor-default
              ${
                hoveredCard === "mission"
                  ? "bg-white dark:bg-slate-800 border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.4)] scale-[1.02]"
                  : "bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 shadow-sm"
              }`}
          >
            <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">
              Our Mission
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Our mission at PASS The Excellence is to give quality online,
              affordable, and effective german classes with all the required
              materials and help students to fulfill their dream of learning and
              passing german to move to germany for ausbildung, study or work
              purposes.
            </p>
          </div>

          {/* Vision Card */}
          <div
            onMouseEnter={() => setHoveredCard("vision")}
            onMouseLeave={() => setHoveredCard(null)}
            className={`flex-1 p-8 rounded-2xl border-2 transition-all duration-500 cursor-default
              ${
                hoveredCard === "vision"
                  ? "bg-white dark:bg-slate-800 border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.4)] scale-[1.02]"
                  : "bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 shadow-sm"
              }`}
          >
            <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">
              Our Vision
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              To make quality German language education accessible and
              affordable for every Nepali students all over the world, and expand our services to exam preparation classes, finding ausbildung contracts, study and job opportunities in Germany for our students.
              We aim to be the one stop solution for all Germany related services in Nepal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
    