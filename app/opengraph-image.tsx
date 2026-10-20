import { ogImage } from "@/lib/seo/og-image";

/**
 * Social share card, rendered at build time.
 *
 * The layout previously pointed at "/logo.png", which is not in /public - so
 * every Facebook, WhatsApp and LinkedIn share showed a broken preview. Using
 * the file convention instead means the asset can never go missing: Next
 * generates it from this component and wires up the meta tags automatically.
 *
 * Courses, quizzes and blog posts have their own cards (see lib/seo/og-image).
 */
export const alt =
  "Pass The Excellence - Online German Language Classes in Nepal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({
    eyebrow: "Pass The Excellence",
    title: "Online German Language Classes in Nepal",
    footer: "A1 · A2 · B1 · B2 · Exam Preparation",
  });
}
