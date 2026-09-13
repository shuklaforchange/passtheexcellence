/**
 * Route-transition fallback.
 *
 * Shown while a navigated-to segment streams in, so the previous page does not
 * simply sit frozen after a click.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-brand dark:border-gray-700 dark:border-t-brand" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
