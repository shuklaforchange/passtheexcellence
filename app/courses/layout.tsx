export { metadata } from "./metadata";

/**
 * Metadata only. Structured data is NOT emitted here because this layout also
 * wraps /courses/[level], and those pages build their own Course and
 * BreadcrumbList entities — emitting the catalogue here too would duplicate
 * every course entity on every level page.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
