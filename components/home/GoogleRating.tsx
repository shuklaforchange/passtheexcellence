/**
 * Static 5-star Google rating.
 *
 * This used to render MUI's `<Rating>`, which dragged @mui/material,
 * @mui/icons-material and both Emotion packages into the homepage bundle -
 * roughly 150KB of JavaScript for a read-only row of five stars. It is a
 * server component now and ships no JavaScript at all.
 */

const STAR_COUNT = 5;

export default function GoogleRating() {
  return (
    <div
      className="flex items-center gap-2"
      role="img"
      aria-label={`Rated ${STAR_COUNT} out of ${STAR_COUNT} stars on Google`}
    >
      <span className="flex" aria-hidden>
        {Array.from({ length: STAR_COUNT }, (_, index) => (
          <svg
            key={index}
            viewBox="0 0 24 24"
            width="44"
            height="44"
            fill="#FFD700"
            focusable="false"
          >
            <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </span>
      <span className="text-[22px] text-[#FFD700]" aria-hidden>
        {STAR_COUNT}
      </span>
    </div>
  );
}
