import Link from "next/link";
import Image from "next/image";
import OurCoursesButton from "./OurCoursesButton";
import DemoVideoButton from "./DemoVideoButton";
import { FiCheck } from "react-icons/fi";
import Reveal from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";
import { COURSES } from "@/lib/data/courses";

/**
 * Shaped from the shared catalogue so the homepage and the enrol page can no
 * longer disagree about price or duration.
 *
 * The homepage deliberately shows only the three entry levels. The full
 * catalogue, including B2 and personalised tutoring, lives on /courses, which
 * this section links to.
 */
const CourseData = COURSES.filter((course) => course.showOnHomepage).map((course) => ({
  imageSrc: course.imageSrc,
  title: course.title,
  description: course.description,
  COurseDuration: course.courseDuration,
  ClassDuration: course.classDuration,
  price: course.price,
  demoVdo: course.demoVideoUrl,
  popular: course.popular,
}));


/**
 * A server component: the only interactive part of a card, the demo video,
 * is the DemoVideoButton client island.
 */
export default function CourseCards() {
  return (
      <section className="w-full py-10 sm:py-12 lg:py-16 px-2 sm:px-4 relative overflow-hidden">
        <div className="mx-auto w-full max-w-7xl flex flex-col gap-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto px-2">
            <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-brand/10 text-brand font-semibold text-xs sm:text-sm mb-3 sm:mb-4">
              Our Courses
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
              Choose Your <span className="text-brand">Learning Path</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300">
              Comprehensive German language courses designed to take you from
              beginner to advanced levels with expert guidance.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {CourseData.map((course, idx) => (
              <Reveal
                as="article"
                key={course.title}
                delayMs={idx * 100}
                className={cn(
                  "block",
                  "group relative flex flex-col h-full rounded-3xl p-1",

                  course.popular
                    ? "bg-brand"
                    : "bg-gray-200 dark:bg-gray-800"
                )}
              >
                <div className="flex flex-col h-full w-full rounded-[20px] bg-white dark:bg-gray-900 p-6 relative overflow-hidden">
                  {/* Badge */}
                  {course.popular && (
                    <div className="absolute top-0 right-0 bg-brand text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                      MOST POPULAR
                    </div>
                  )}

                  {/* Image */}
                  <div className="mx-auto mb-6 relative w-full h-48 flex items-center justify-center">
                    <Image
                      src={course.imageSrc}
                      alt={course.title}
                      width={220}
                      height={220}
                      className="object-contain h-full w-auto drop-shadow-xl transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {course.title}
                    </h3>

                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-3xl font-bold text-brand">
                        {course.price}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        / course
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
                      {course.description}
                    </p>

                    <div className="space-y-3 mb-8 flex-1">
                      <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                        <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                          <FiCheck size={14} />
                        </div>
                        <span>Duration: {course.COurseDuration}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                        <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                          <FiCheck size={14} />
                        </div>
                        <span>{course.ClassDuration}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                        <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                          <FiCheck size={14} />
                        </div>
                        <span>Live online classes with recordings</span>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="grid grid-cols-2 gap-3 mt-auto">
                      <Link
                        href="/enroll"
                        className={cn(
                          "rounded-xl px-4 py-3 text-sm font-semibold text-white text-center",
                          "bg-brand hover:bg-[#4018dd]",
                          "shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40",
                          "transition-all active:scale-95"
                        )}
                      >
                        Enroll Now
                      </Link>

                      <DemoVideoButton videoUrl={course.demoVdo} />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Bottom Button */}
          <div className="flex justify-center mt-8">
            <OurCoursesButton
              text="Enroll Now"
              imgSrc="/a1.jpg"
              href="/enroll"
            />
          </div>
        </div>
      </section>
  );
}
