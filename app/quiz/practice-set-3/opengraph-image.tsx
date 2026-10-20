import { getQuiz } from "@/lib/data/quizzes";
import { ogImage } from "@/lib/seo/og-image";

const quiz = getQuiz("practice-set-3");

export const alt = `${quiz.title} - Pass The Excellence`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Free German Test", title: quiz.title });
}
