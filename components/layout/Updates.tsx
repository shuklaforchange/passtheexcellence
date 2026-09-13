"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MdWhatsapp } from "react-icons/md";

import { CONTACT } from "@/lib/constants/site";
import { UPDATES } from "@/lib/data/updates";

/**
 * Announcement popover in the navbar.
 *
 * Reads from lib/data/updates so the desktop and mobile headers can no longer
 * drift apart — the list used to be copy-pasted into both navbar files.
 */
export default function Updates() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative inline-block" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="group relative flex items-center gap-3 rounded-full border-2 border-zinc-200 bg-white px-4 py-2 text-zinc-900 shadow-md transition-colors duration-200 hover:border-green-500 active:scale-95 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-green-400 sm:gap-5"
      >
        <span className="relative flex h-4 w-4" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
          <span className="relative inline-flex h-4 w-4 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,1)]" />
        </span>
        <span className="text-sm font-bold tracking-tight md:text-base">
          Updates
        </span>
        <span className="sr-only">{UPDATES.length} new announcements</span>
      </button>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-label="Latest updates"
          className="animate-in fade-in slide-in-from-top-2 absolute -right-5 z-[100] mt-4 w-[min(20rem,75vw)] origin-top-right overflow-hidden rounded-2xl border-2 border-zinc-100 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] duration-200 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center justify-between border-b border-zinc-100 p-5 dark:border-zinc-800">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              Latest Updates
            </h2>
            <span className="rounded bg-green-100 px-2 py-1 text-[10px] font-black uppercase text-green-700 dark:bg-green-900/30 dark:text-green-400">
              {UPDATES.length} New
            </span>
          </div>

          <ul className="custom-scrollbar max-h-[40vh] overflow-y-auto md:max-h-[300px]">
            {UPDATES.map((item, index) => (
              <li
                key={item.id}
                className={`p-5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50 ${
                  index !== UPDATES.length - 1
                    ? "border-b border-zinc-50 dark:border-zinc-800/50"
                    : ""
                }`}
              >
                <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-green-600 dark:text-green-400">
                  {item.date}
                </p>
                <h3 className="mb-2 text-base font-bold leading-tight text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>

          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full flex-row items-center justify-center gap-3 bg-zinc-50 p-4 text-sm font-bold text-zinc-900 transition-all hover:bg-green-500 hover:text-white dark:bg-zinc-800/80 dark:text-zinc-100 dark:hover:bg-green-600"
          >
            <MdWhatsapp className="text-2xl" aria-hidden />
            Chat on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
