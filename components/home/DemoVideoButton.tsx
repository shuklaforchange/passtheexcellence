"use client";

import { useEffect, useState } from "react";
import { FiPlay, FiX } from "react-icons/fi";

import { cn } from "@/lib/utils";

// Extract YouTube embed URL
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

/**
 * "Demo" button plus its YouTube modal.
 *
 * The only interactive part of a homepage course card, split out so the cards
 * themselves render on the server and their markup ships no JavaScript.
 */
export default function DemoVideoButton({ videoUrl }: { videoUrl: string }) {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll and close on Escape while the modal is open.
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          "flex items-center justify-center gap-2",
          "rounded-xl px-4 py-3 text-sm font-semibold",
          "border border-gray-200 dark:border-gray-700",
          "text-gray-700 dark:text-gray-200",
          "hover:border-brand hover:text-brand",
          "hover:bg-brand/5",
          "transition-all active:scale-95"
        )}
      >
        <FiPlay size={16} /> Demo
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Course demo video"
          className="animate-fade-in-down fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              autoFocus
              aria-label="Close video"
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-white/20"
            >
              <FiX size={24} aria-hidden />
            </button>

            <div className="aspect-video w-full">
              <iframe
                src={buildYouTubeEmbedUrl(videoUrl)}
                title="Course demo video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
