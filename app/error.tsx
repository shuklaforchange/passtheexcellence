"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Route-level error boundary.
 *
 * Without this, an exception thrown while rendering any page fell through to
 * Next's built-in boundary and the visitor saw a blank screen. The digest is
 * shown so a support conversation can be tied to the server log; the raw
 * message is deliberately not rendered, since it can leak internals.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
        Something went wrong
      </p>

      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        This page failed to load
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-8 text-gray-600 dark:text-gray-400">
        Sorry about that. You can try again, or head back to the homepage.
      </p>

      {error.digest && (
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-500">
          Reference: {error.digest}
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand dark:border-gray-700"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
