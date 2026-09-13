import { ImageResponse } from "next/og";

/**
 * Social share card, rendered at build time.
 *
 * The layout previously pointed at "/logo.png", which is not in /public - so
 * every Facebook, WhatsApp and LinkedIn share showed a broken preview. Using
 * the file convention instead means the asset can never go missing: Next
 * generates it from this component and wires up the meta tags automatically.
 */
export const alt =
  "Pass The Excellence - Online German Language Classes in Nepal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          Pass The Excellence
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          Online German Language Classes in Nepal
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 34,
            opacity: 0.9,
          }}
        >
          A1 &middot; A2 &middot; B1 &middot; Exam Preparation
        </div>
      </div>
    ),
    size
  );
}
