import Image from "next/image";
import Link from "next/link";

import { SITE } from "@/lib/constants/site";

type LogoProps = {
  width?: number;
  height?: number;
  className?: string;
};

/**
 * Rendered at the desktop size and scaled down with CSS on small screens, so
 * one <Image> serves both breakpoints (the old split navbars shipped two).
 */
const SIZE_CLASSES = "w-[80px] lg:w-[100px] h-auto";

/**
 * Wordmark that swaps between the light and dark asset.
 *
 * Both variants render and CSS picks one, because the active theme is not
 * known during SSR — swapping in JS after hydration would flash the wrong
 * logo. `priority` is set: this sits in the header and is an LCP candidate.
 */
export default function Logo({
  width = 100,
  height = 50,
  className,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — home`}
      className={`flex shrink-0 items-center ${className ?? ""}`}
    >
      <Image
        src={SITE.logo}
        alt={`${SITE.name} logo`}
        width={width}
        height={height}
        priority
        className={`block dark:hidden ${SIZE_CLASSES}`}
      />
      <Image
        src={SITE.logoDark}
        alt=""
        aria-hidden
        width={width}
        height={height}
        priority
        className={`hidden dark:block ${SIZE_CLASSES}`}
      />
    </Link>
  );
}
