"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AiFillTikTok } from "react-icons/ai";
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import { RiWhatsappFill } from "react-icons/ri";

import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Updates from "./Updates";
import { NAV_LINKS, SOCIALS } from "@/lib/constants/site";

const DRAWER_SOCIALS = [
  { label: "Facebook", href: SOCIALS.facebook, Icon: FaFacebook },
  { label: "WhatsApp", href: SOCIALS.whatsappGroup, Icon: RiWhatsappFill },
  { label: "YouTube", href: SOCIALS.youtube, Icon: FaYoutube },
  { label: "TikTok", href: SOCIALS.tiktok, Icon: AiFillTikTok },
];

/**
 * Single responsive header.
 *
 * Replaces the previous DesktopNavbar + MobileNavbar pair, which mounted both
 * trees on every page and hid one with CSS - duplicating the DOM, the icon
 * imports and the announcement data. One component now renders the shared
 * chrome, with the link list and the drawer trigger swapping at the lg
 * breakpoint.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close the drawer whenever the route changes, so a programmatic navigation
  // cannot leave it hanging open. Adjusting state during render is React's
  // documented pattern for this; an effect would queue an extra render pass.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setDrawerOpen(false);
  }

  // Opaque background once the page scrolls: the header is fixed and was
  // previously blur-only, so body text showed through it illegibly.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? "border-black/10 bg-background/85 shadow-lg backdrop-blur-xl dark:border-white/10"
            : "border-transparent bg-background/60 backdrop-blur-xl"
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex w-full items-center justify-between gap-4 px-4 py-1 lg:px-6 xl:px-10"
        >
          <Logo width={100} height={50} />

          <Updates />

          {/* Desktop links */}
          <ul className="hidden items-center gap-4 text-sm font-medium lg:flex lg:gap-6 lg:text-base xl:gap-10 xl:text-lg">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href} className="group relative">
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`transition-colors duration-300 ${
                      isActive ? "font-semibold text-brand" : "hover:text-brand"
                    }`}
                  >
                    {link.name}
                  </Link>
                  <span
                    aria-hidden
                    className={`absolute -bottom-1 left-0 h-[3px] w-full transform-gpu rounded-full bg-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "origin-left scale-x-100"
                        : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
                    }`}
                  />
                </li>
              );
            })}
            <li>
              <ThemeToggle />
            </li>
          </ul>

          {/* Mobile controls */}
          <div className="flex items-center gap-4 lg:hidden">
            <ThemeToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-controls="mobile-menu"
              aria-expanded={drawerOpen}
              className="rounded-md p-2 transition-colors hover:bg-foreground/10"
            >
              <FiMenu size={24} aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      {/* Backdrop sits behind the drawer and closes it on click. */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setDrawerOpen(false)}
          aria-hidden
        />
      )}

      {/*
        `inert` keeps the closed drawer out of the tab order entirely. Before,
        the off-screen panel stayed focusable, so keyboard users tabbed into
        invisible links.
      */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!drawerOpen}
        className={`fixed inset-y-0 right-0 z-50 w-full transform border-l border-black/10 bg-background/95 backdrop-blur-2xl transition-transform duration-300 ease-in-out dark:border-white/15 sm:w-80 lg:hidden ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/15">
          <h2 className="text-lg font-bold">Menu</h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            className="rounded-md p-2 transition-colors hover:bg-foreground/10"
          >
            <FiX size={24} aria-hidden />
          </button>
        </div>

        <div className="flex h-[calc(100%-4rem)] flex-col justify-between overflow-y-auto">
          <ul className="flex flex-col gap-2 p-6">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setDrawerOpen(false)}
                    className={`block rounded-xl px-4 py-3 transition-colors duration-200 ${
                      isActive
                        ? "bg-brand/10 font-semibold text-brand"
                        : "hover:bg-foreground/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-black/10 p-6 dark:border-white/15">
            <ul className="mb-6 flex justify-center gap-6">
              {DRAWER_SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="text-muted-foreground transition-colors hover:text-brand"
                  >
                    <Icon size={20} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href="/enroll"
              onClick={() => setDrawerOpen(false)}
              className="block w-full rounded-xl bg-brand py-3 text-center font-bold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-hover"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
