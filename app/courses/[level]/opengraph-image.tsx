import { COURSE_LEVELS, getCourseLevel } from "@/lib/data/course-levels";
import { ogImage } from "@/lib/seo/og-image";

export const alt = "German course in Nepal - Pass The Excellence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return COURSE_LEVELS.map((level) => ({ level: level.slug }));
}

export default async function Image({ params }: { params: Promise<{ level: string }> }) {
  const { level: slug } = await params;
  const level = getCourseLevel(slug);
  return ogImage({
    eyebrow: "Pass The Excellence",
    title: level?.h1 ?? "German Courses in Nepal",
    footer: "Online classes taught in Nepali",
  });
}
