import { ImageResponse } from "next/og";

/**
 * Brand-styled 1200x630 share card, shared by every opengraph-image route.
 *
 * Routes render their own title on it, so a shared course, quiz or blog link
 * previews as that page rather than as a generic homepage card.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

type OgImageOptions = {
  /** Small uppercase line above the title, e.g. "German Level Test". */
  eyebrow: string;
  title: string;
  /** Line under the title. Defaults to the site name. */
  footer?: string;
};

export function ogImage({ eyebrow, title, footer = "passtheexcellence.com" }: OgImageOptions) {
  // Long blog titles need a smaller size to stay inside the card.
  const titleSize = title.length > 60 ? 58 : title.length > 40 ? 68 : 78;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #5227FF 0%, #8A5CFF 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 6,
            textTransform: "uppercase",
            opacity: 0.85,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: titleSize,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 34,
            opacity: 0.9,
          }}
        >
          {footer}
        </div>
      </div>
    ),
    OG_SIZE
  );
}
