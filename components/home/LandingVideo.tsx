"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay, FaVolumeMute, FaVolumeUp } from "react-icons/fa";

type LandingVideoProps = {
  videoSrc: string;
  thumbnailSrc: string;
};

/**
 * Hero video with a click-to-load poster.
 *
 * PTEVideo.mp4 is ~55MB. The previous version rendered `<video src=...>` with
 * `preload="metadata"`, so every homepage visitor paid a range request against
 * that file before ever pressing play. Here the `src` is attached only after
 * the first interaction, so an unplayed video costs exactly one optimised
 * poster image.
 */
export default function LandingVideo({
  videoSrc,
  thumbnailSrc,
}: LandingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  /** Distinguishes a deliberate pause from one caused by scrolling away. */
  const userPausedRef = useRef(false);
  const autoPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      userPausedRef.current = true;
      autoPausedRef.current = false;
      video.pause();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    setHasStarted(true);
    // play() rejects if the browser blocks autoplay or the source fails;
    // swallowing it silently would leave the UI stuck showing a pause button.
    void video.play().then(
      () => setIsPlaying(true),
      () => setIsPlaying(false)
    );
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !isMuted;
    video.muted = next;
    setIsMuted(next);
  };

  // Pause when scrolled out of view, resume when scrolled back - unless the
  // viewer paused it themselves.
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !hasStarted) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;

        if (!entry.isIntersecting && !video.paused) {
          autoPausedRef.current = true;
          video.pause();
          setIsPlaying(false);
          return;
        }

        if (
          entry.isIntersecting &&
          autoPausedRef.current &&
          !userPausedRef.current
        ) {
          autoPausedRef.current = false;
          void video.play().then(
            () => setIsPlaying(true),
            () => setIsPlaying(false)
          );
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [hasStarted]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden rounded-md bg-gray-500 lg:rounded-xl"
    >
      {!hasStarted && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play the Pass The Excellence introduction video"
          className="absolute inset-0 z-10 flex items-center justify-center bg-black/40"
        >
          <Image
            src={thumbnailSrc}
            alt="Pass The Excellence introduction video: online German language classes in Nepal"
            fill
            sizes="(min-width: 768px) 54vw, 100vw"
            priority
            className="object-cover"
          />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/80 shadow-xl">
            <FaPlay className="ml-1 text-black" aria-hidden />
          </span>
        </button>
      )}

      <video
        ref={videoRef}
        // Attaching the source only after the first play keeps the 55MB file
        // off the critical path entirely.
        src={hasStarted ? videoSrc : undefined}
        className="absolute inset-0 h-full w-full object-cover"
        preload="none"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      {hasStarted && (
        <div className="absolute bottom-4 right-4 z-20 flex gap-3">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
          >
            {isPlaying ? <FaPause aria-hidden /> : <FaPlay aria-hidden />}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
          >
            {isMuted ? <FaVolumeMute aria-hidden /> : <FaVolumeUp aria-hidden />}
          </button>
        </div>
      )}
    </div>
  );
}
