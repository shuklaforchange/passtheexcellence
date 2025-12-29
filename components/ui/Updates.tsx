"use client";

import  { useState, useRef, useEffect } from "react";
import { MdWhatsapp } from "react-icons/md";

interface UpdateItem {
  id: number;
  date: string;
  title: string;
  description: string;
}

interface UpdateButtonProps {
  updates: UpdateItem[];
}

const Updates = ({ updates }: UpdateButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={containerRef}>
      {/* --- THE BUTTON --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-5 py-2 px-4
                   /* Light Mode: Stronger borders and deep text */
                   bg-white text-zinc-900 border-2 border-zinc-200
                   /* Dark Mode: Vibrant green accents and deep black */
                   dark:bg-zinc-950 dark:text-zinc-100 dark:border-zinc-800
                   /* Interactions */
                   hover:border-green-500 dark:hover:border-green-400
                   rounded-full transition-all duration-200 shadow-md active:scale-95"
      >
        <div className="relative flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 shadow-[0_0_12px_rgba(34,197,94,1)]"></span>
        </div>

        <span className="text-sm md:text-base font-bold tracking-tight">
          Updates
        </span>
      </button>

      {/* --- THE UPDATES CARD --- */}
      {isOpen && (
        <div
          className="absolute -right-5 mt-4 w-[65vw] sm:w-70 md:w-[300px] 
                        z-[100] overflow-hidden rounded-2xl 
                        /* Light Mode: Solid White with Heavy Shadow */
                        bg-white border-2 border-zinc-100 shadow-[0_20px_50px_rgba(0,0,0,0.15)]
                        /* Dark Mode: Solid Black with Subtle Glow */
                        dark:bg-zinc-900 dark:border-zinc-800 dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]
                        animate-in fade-in slide-in-from-top-2 duration-200 origin-top-right"
        >
          <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
              Latest Updates
            </h3>
            <span className="px-2 py-1 text-[10px] font-black uppercase bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded">
              {updates.length} New
            </span>
          </div>

          <div className="max-h-[40vh] md:max-h-[300px] overflow-y-auto custom-scrollbar">
            {updates.length > 0 ? (
              updates.map((item, index) => (
                <div
                  key={item.id}
                  className={`p-5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50 
                    ${
                      index !== updates.length - 1
                        ? "border-b border-zinc-50 dark:border-zinc-800/50"
                        : ""
                    }`}
                >
                  <p className="text-[11px] font-bold text-green-600 dark:text-green-400 uppercase tracking-widest mb-1">
                    {item.date}
                  </p>
                  <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-2 leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              ))
            ) : (
              <div className="p-10 text-center">
                <p className="text-zinc-500 dark:text-zinc-400">
                  All caught up!
                </p>
              </div>
            )}
          </div>

          <a href="https://wa.me/+9779808699330" target="_blank" rel="noopener noreferrer" className=" flex flex-row items-center justify-center gap-3 w-full p-4 text-sm font-bold text-zinc-900 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-800/80 hover:bg-green-500 hover:text-white dark:hover:bg-green-600 transition-all">
            <MdWhatsapp className="text-2xl" />
            Chat on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
};

export default Updates;
