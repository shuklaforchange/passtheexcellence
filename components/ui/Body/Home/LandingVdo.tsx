"use client";

import { useEffect, useRef, useState } from "react";
import { FaPlay, FaPause, FaVolumeMute, FaVolumeUp } from "react-icons/fa";

interface Props {
  videoSrc: string;
  thumbnailSrc: string;
}

export default function LandingVdo({ videoSrc, thumbnailSrc }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const userPausedRef = useRef(false); // 👤 manual pause
  const autoPausedRef = useRef(false); // 👀 scroll pause

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // ▶️ Play / Pause (USER ACTION)
  const togglePlay = () => {
    if (!videoRef.current) return;

    if (!hasStarted) setHasStarted(true);

    if (isPlaying) {
      userPausedRef.current = true; // 👤 user intent
      autoPausedRef.current = false;
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  // 🔊 Mute
  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // 👀 Scroll-based auto pause / resume
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current || !hasStarted) return;

        // Leaving viewport → auto pause
        if (!entry.isIntersecting && isPlaying) {
          autoPausedRef.current = true;
          videoRef.current.pause();
          setIsPlaying(false);
        }

        // Re-entering viewport → auto resume
        if (
          entry.isIntersecting &&
          autoPausedRef.current &&
          !userPausedRef.current
        ) {
          videoRef.current.play();
          setIsPlaying(true);
          autoPausedRef.current = false;
        }
      },
      { threshold: 0.4 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [isPlaying, hasStarted]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video overflow-hidden rounded-md lg:rounded-xl bg-gray-500"
    >
      {/* Thumbnail ONLY before first play */}
      {!hasStarted && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 z-10 flex items-center justify-center bg-black/40"
        >
          <img
            src={thumbnailSrc}
            alt="Video thumbnail"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative flex items-center justify-center w-14 h-14 bg-white/80 rounded-full shadow-xl">
            <FaPlay className="text-black ml-1" />
          </div>
        </button>
      )}

      {/* Video */}
      <video
        ref={videoRef}
        src={videoSrc}
        className="absolute inset-0 w-full h-full object-cover"
        preload="metadata"
        playsInline
      />

      {/* Minimal floating controls */}
      {hasStarted && (
        <div className="absolute bottom-4 right-4 z-20 flex gap-3">
          <button
            onClick={togglePlay}
            className="w-10 h-10 flex items-center justify-center bg-black/60 text-white rounded-full hover:bg-black/80 transition"
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          <button
            onClick={toggleMute}
            className="w-10 h-10 flex items-center justify-center bg-black/60 text-white rounded-full hover:bg-black/80 transition"
          >
            {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
          </button>
        </div>
      )}
    </div>
  );
}
