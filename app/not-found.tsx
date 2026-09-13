import type { Metadata } from "next";
import Link from "next/link";

import { NAV_LINKS } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  // A 404 must never be indexed, or it competes with real pages in search.
  robots: { index: false, follow: true },
};

/**
 * 404 page.
 *
 * The previous version was a bare heading on an empty screen with no way back
 * into the site — a dead end for both visitors and crawlers. This one offers
 * the primary routes so a mistyped or stale URL still leads somewhere useful.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
        Error 404
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        We couldn&apos;t find that page
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-8 text-gray-600 dark:text-gray-400">
        The page you are looking for may have been moved or no longer exists.
        Here is where most visitors go next.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Back to home
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand dark:border-gray-700"
        >
          Contact us
        </Link>
      </div>

      <nav aria-label="Popular pages" className="mt-12">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-gray-600 underline-offset-4 transition-colors hover:text-brand hover:underline dark:text-gray-400"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
