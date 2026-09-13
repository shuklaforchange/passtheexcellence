export { metadata } from "./metadata";

/**
 * Structured data is NOT emitted here: this layout also wraps the ten nested
 * quiz routes, which build their own BreadcrumbList in QuizLearningPage. The
 * index page's breadcrumb lives in ./page.tsx instead.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
