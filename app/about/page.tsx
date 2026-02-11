"use client";

import Image from "next/image"
import MissionVision from "@/components/ui/MiVi";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlay, FiX } from "react-icons/fi";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const teamMembers = [
  {
    name: "Purushottam Shukla",
    role: "Founder",
    certification: "Goethe B2 Certified",
    image: "/purushottam1.jpg",
    bio: "Purushottam Shukla is Nepalese Entrepreneur who loves to share his ideas and help people through his innovative solutions.",
    demoVdo: "",
  },
  {
    name: "Unish Timsina",
    role: "Senior Instructor",
    certification: "Goethe B2 Certified",
    image: "/unish1.jpg",
    demoVdo: "https://youtu.be/U39CChS-bcQ?si=4jNsSDo_VRkkrHnI",
  },
  {
    name: "Aarushi Singh",
    role: "Senior Instructor",
    certification: "Goethe B2 Certified",
    image: "/aarushi1.jpg",
    demoVdo: "https://youtu.be/4C-8WMIxsUQ?si=31neVJXYhHdSzOVz",
  },
  {
    name: "Sanjay Shrestha",
    role: "Senior Instructor",
    certification: "Native German Speaker",
    image: "/sanjay.jpeg",
    demoVdo: "https://youtu.be/gPD0UoqVW2w?si=HbDHX5JPBxNyMEFW",
  },

  {
    name: "Shubhechchha Karki",
    role: "Instructor",
    certification: "Goethe B2 Certified",
    image: "/subekshya.jpg",
    demoVdo: "https://youtu.be/6XfRSaSRFZw?si=_JQV4fDFk9uf6l9N",
  },
  {
    name: "Nirajan Dahal",
    role: "Instructor",
    certification: "Goethe B2 Certified",
    image: "/nirajan1.jpeg",
    demoVdo: "https://youtu.be/toIbOIL4iCc?si=QXyJiqBCU0hFqMO8",
  },
];

const milestones = [
  { year: "Sept 1, 2024", event: "Started A1 with 10 students" },
  { year: "Oct 2024", event: "Built a team of 2 teachers" },
  {
    year: "Jan 2025",
    event: "Launched premium personalised european batches",
  },
  { year: "March 2025", event: "Team was expanded to 5 members" },
  {
    year: "Feb 2025",
    event: "Got our 1st student who passed b1 german exam in hamburg",
  },
  {
    year: "Aug 2025",
    event:
      "Taught 400+ students from Nepal and 15 other countries of the world",
  },
  {
    year: "Sept 1, 2025",
    event: "Celebrated 1st anniversary with 5 students passing b1/b2 levels",
  },
  {
    year: "Nov 2025",
    event: "Taught German Language to 500+ students for A1/A2/B1 levels",
  },
  {
    year: "Jan 1, 2026",
    event:
      "Lauched our website and made German Language learning more accessible in Nepal",
  },
];

const buildYouTubeEmbedUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    let videoId: string | null = null;

    if (host.includes("youtu.be")) {
      videoId = parsed.pathname.replace("/", "");
    } else if (host.includes("youtube.com")) {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v");
      } else if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/").pop() ?? null;
      } else if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/")[2] ?? null;
      }
    }

    return videoId
      ? `https://www.youtube.com/embed/${videoId}?autoplay=1`
      : url;
  } catch {
    return url;
  }
};

export default function About() {

    const [activeDemoUrl, setActiveDemoUrl] = useState<string | null>(null);
    const embedUrl = activeDemoUrl ? buildYouTubeEmbedUrl(activeDemoUrl) : null;
  
    // Lock Body Scroll When Modal Opens
    useEffect(() => {
      if (activeDemoUrl) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
      return () => {
        document.body.style.overflow = "";
      };
    }, [activeDemoUrl]);
  
    // ESC to close modal
    useEffect(() => {
      const close = (e: KeyboardEvent) => {
        if (e.key === "Escape") setActiveDemoUrl(null);
      };
      window.addEventListener("keydown", close);
      return () => window.removeEventListener("keydown", close);
    }, []);

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center">
          <span className="inline-block mb-4 px-4 py-1.5 text-sm font-medium text-[#5227FF] bg-[#5227FF]/10 rounded-full animate-fade-in">
            Our Story
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-gray-900 via-[#5227FF] to-[#8A5CFF] dark:from-white dark:via-[#a68bff] dark:to-[#c4b5fd] bg-clip-text text-transparent animate-fade-in">
            About Pass The Excellence
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in-up">
            Nepal&apos;s most affordable and effective online German language
            institute, dedicated to helping students achieve their dreams of
            studying and working in Germany.
          </p>
        </div>
      </section>
      <MissionVision />

      {/* Why Choose Us */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <span className="text-[#5227FF] font-semibold uppercase tracking-wider text-sm">
              Why Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">
              What Makes Us Different
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "💰",
                title: "Affordable",
                desc: "Most competitive prices in Nepal",
              },
              {
                icon: "🎓",
                title: "Expert Teachers",
                desc: "Certified & experienced instructors",
              },
              {
                icon: "🌐",
                title: "100% Online",
                desc: "Learn from anywhere in Nepal",
              },
              {
                icon: "📚",
                title: "Quality Content",
                desc: "Comprehensive curriculum",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-[#5227FF] transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
                <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center mb-12">
          <span className="text-[#5227FF] font-semibold uppercase tracking-wider text-sm">
            Milestones in Our Story
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">
            Our Journey
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-[#5227FF] to-[#8A5CFF]" />
          <div className="space-y-12">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-8 ${
                  idx % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div
                  className={`flex-1 ${
                    idx % 2 === 0 ? "text-right" : "text-left"
                  }`}
                >
                  <div className="inline-block p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <span className="text-[#5227FF] font-bold text-xl">
                      {m.year}
                    </span>
                    <p className="text-gray-700 dark:text-gray-300 mt-1">
                      {m.event}
                    </p>
                  </div>
                </div>
                <div className="w-4 h-4 rounded-full bg-[#5227FF] border-4 border-white dark:border-gray-900 shadow-lg z-10" />
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <span className="text-[#5227FF] font-semibold uppercase tracking-wider text-sm">
              Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">
              Meet Our Experts
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-center hover:border-[#5227FF] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col items-center gap-2"
              >
                <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-[#5227FF]/20 group-hover:ring-[#5227FF]/50 transition-all duration-300">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="font-bold text-xl text-gray-900 dark:text-white">
                  {member.name}
                </h3>

                <p className="text-[#5227FF] font-medium mt-1">{member.role}</p>
                <p className="text-[#5227FF] font-medium mt-1">
                  {member.certification}
                </p>

                {/* ✅ CONDITIONAL RENDERING */}
                {member.demoVdo ? (
                  <button
                    type="button"
                    onClick={() => setActiveDemoUrl(member.demoVdo)}
                    className={cn(
                      "flex items-center justify-center gap-2",
                      "rounded-xl px-4 py-3 text-sm font-semibold",
                      "border border-gray-200 dark:border-gray-700",
                      "text-gray-700 dark:text-gray-200",
                      "hover:border-[#5227FF] hover:text-[#5227FF]",
                      "hover:bg-[#5227FF]/5",
                      "transition-all active:scale-95"
                    )}
                  >
                    <FiPlay size={16} /> Demo
                  </button>
                ) : (
                  <p className="mt-4 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {member.bio}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#5227FF] to-[#8A5CFF] p-12 text-center text-white">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have transformed their lives with
              German language skills.
            </p>
            <a
              href="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#5227FF] font-bold rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl"
            >
              Explore Courses
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <AnimatePresence>
        {embedUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            onClick={() => setActiveDemoUrl(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border-1 border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveDemoUrl(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors"
              >
                <FiX size={24} />
              </button>

              <div className="aspect-video w-full">
                <iframe
                  src={embedUrl}
                  title="Course demo video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
