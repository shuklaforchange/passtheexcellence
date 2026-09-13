import Link from "next/link";

import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import type { Breadcrumb } from "@/lib/seo/json-ld";

type BreadcrumbsProps = {
  /**
   * The full trail including Home and the current page, in order. The last
   * item is rendered as plain text, not a link, because it is where you are.
   */
  trail: readonly Breadcrumb[];
  className?: string;
};

/**
 * Visible breadcrumb trail plus matching BreadcrumbList JSON-LD.
 *
 * Emitting both from one component is deliberate: Google's guidance is that
 * structured data should describe content a user can actually see, and a
 * visible trail is also what lets an LLM reconstruct where a page sits in the
 * site. Keeping them in one place means they can never drift apart.
 */
export default function Breadcrumbs({ trail, className }: BreadcrumbsProps) {
  if (trail.length < 2) return null;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-500 dark:text-slate-400">
          {trail.map((crumb, index) => {
            const isLast = index === trail.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {isLast ? (
                  <span aria-current="page" className="font-medium text-stone-700 dark:text-slate-200">
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    href={crumb.path}
                    className="underline-offset-4 transition-colors hover:text-brand hover:underline"
                  >
                    {crumb.name}
                  </Link>
                )}
                {!isLast && (
                  <span aria-hidden className="select-none text-stone-300 dark:text-slate-600">
                    /
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
