import Community from "@/components/home/Community";
import CourseCards from "@/components/home/Courses";
import KeyFacts from "@/components/home/KeyFacts";
import Landing from "@/components/home/Landing";
import ResultCard from "@/components/home/ResultCard";
import StatsSection from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/shared/FAQ";
import JsonLd from "@/components/shared/JsonLd";
import { HOME_FAQS } from "@/lib/data/faqs";
import { STUDENT_RESULTS } from "@/lib/data/results";
import { courseListJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  path: "/",
  title: "Online German Classes in Nepal, A1–B2",
  description:
    "Learn German online in Nepali, from A1 to B2. Live and recorded classes, Goethe exam preparation and A1 fees from रु 4,000. Book a free demo class.",
});

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center px-3 py-6 sm:px-4 md:px-8 md:py-12 lg:px-16 lg:py-16 xl:px-24 xl:py-24">
      <JsonLd data={[faqJsonLd(HOME_FAQS), courseListJsonLd()]} />

      <div className="w-full max-w-[1400px]">
        <Landing />
        <CourseCards />
        <StatsSection />
        <KeyFacts />
        <Community />
        <Testimonials />

        <section className="mt-10" aria-labelledby="results-heading">
          <h2
            id="results-heading"
            className="text-center text-2xl font-bold sm:text-3xl md:text-4xl"
          >
            Our Results Speak!
          </h2>

          <ul className="mt-8 grid w-full grid-cols-1 place-items-center gap-4 sm:grid-cols-2 sm:gap-6 sm:mt-10 xl:grid-cols-3">
            {/* Every card is well below the fold - none are given priority, so
                they never compete with the hero for bandwidth. */}
            {STUDENT_RESULTS.map((result) => (
              <li key={result.imageSrc} className="flex w-full justify-center">
                <ResultCard
                  imageSrc={result.imageSrc}
                  alt={result.alt}
                  level={result.level}
                />
              </li>
            ))}
          </ul>

          <p className="mt-6 p-2 text-center text-lg text-gray-600 dark:text-gray-400">
            +Many More
          </p>
        </section>

        <FAQ
          data={HOME_FAQS}
          title="Course Details"
          description="Find answers to common questions about our online classes."
        />
      </div>
    </main>
  );
}
