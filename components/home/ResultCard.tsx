import Image from "next/image";

type ResultCardProps = {
  imageSrc: string;
  alt: string;
  /** CEFR level badge, e.g. "B1". */
  level: string;
  /**
   * Only the first row should load eagerly. Everything below the fold stays
   * lazy so the homepage does not fetch nine screenshots up front.
   */
  priority?: boolean;
};

/**
 * A single student-result screenshot.
 *
 * These are 1-1.8MB PNG exports. Rendered through next/image they are
 * re-encoded to AVIF/WebP at the size actually displayed, which takes the
 * homepage's image payload from roughly 12MB down to a few hundred kilobytes.
 * The `sizes` hint mirrors the grid: 1 column on mobile, 2 at sm, 3 at xl.
 */
export default function ResultCard({
  imageSrc,
  alt,
  level,
  priority = false,
}: ResultCardProps) {
  return (
    <figure className="relative flex w-full max-w-[350px] flex-col items-center justify-center sm:max-w-[280px] md:max-w-[350px] lg:max-w-[370px] xl:max-w-[400px]">
      <div className="group relative aspect-[4/5] w-full rounded-[2rem] border border-gray-400 bg-white p-3 shadow-xl transition-shadow duration-500 ease-in-out hover:shadow-2xl dark:border-gray-500 dark:bg-gray-900 sm:p-4">
        <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
          <Image
            src={imageSrc}
            alt={alt}
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 640px) 45vw, 90vw"
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <p className="absolute left-0 top-0 z-[2] rounded-xl bg-brand p-2 text-white shadow-lg">
          <span aria-hidden>&#11088;</span> {level} Passed
        </p>
      </div>
    </figure>
  );
}
