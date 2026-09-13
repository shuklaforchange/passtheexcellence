"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  /** Stagger, in milliseconds, applied once the element enters the viewport. */
  delayMs?: number;
  className?: string;
  /** Rendered element. Use the semantically correct tag for the content. */
  as?: "div" | "article" | "section" | "li";
};

/**
 * Fades and lifts its children into view the first time they are scrolled to.
 *
 * This is the scroll-reveal pattern the site used Framer Motion's
 * `whileInView` for. Framer Motion is roughly 110KB of JavaScript; one
 * IntersectionObserver and two CSS properties do the same job here, which is
 * what kept it off the homepage bundle.
 *
 * Content is always rendered - only opacity and transform change - so it is
 * present for crawlers and for anyone who never scrolls.
 */
export default function Reveal({
  children,
  delayMs = 0,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Reduced motion is handled globally in globals.css, which collapses every
    // transition duration - no special case needed here.
    if (typeof IntersectionObserver === "undefined") {
      // Deferred to the next frame rather than set synchronously, which would
      // force a second render pass during commit.
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // The ref type varies with the tag; the cast keeps the public API simple.
      ref={ref as React.Ref<never>}
      style={{ transitionDelay: visible ? `${delayMs}ms` : undefined }}
      className={`transition-[opacity,transform] duration-500 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
