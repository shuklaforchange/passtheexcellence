import { IoCall } from "react-icons/io5";

import ContactNowButton from "@/components/home/ContactNowButton";
import LandingVideo from "@/components/home/LandingVideo";
import OurCoursesButton from "@/components/home/OurCoursesButton";

/**
 * Homepage hero.
 *
 * A server component: nothing here is interactive. The entrance animations are
 * plain CSS classes from globals.css - they previously came from animate.css,
 * a ~70KB stylesheet imported globally for three effects, one of which ran on
 * the <h1> and so delayed the Largest Contentful Paint.
 */
export default function Landing() {
  return (
    <section className="mt-20 flex w-full flex-col items-center justify-between gap-10 md:flex-row md:items-start lg:mt-15">
      <div className="w-full px-2 text-center md:px-0 md:text-left">
        <div className="flex flex-col md:flex-row lg:flex-row">
          {/*
            `@container` makes this column the measuring reference for the
            headline below, so the type responds to the column's real width
            rather than to breakpoints. That matters because the column is only
            46% of the row from md up.
          */}
          <div className="@container md:basis-[46%] lg:basis-[46%]">
            {/*
              Both lines of the h1 share one fluid size, as in the original
              design, so the brand line can never end up smaller than the
              "Welcome to" above it. 7.5cqw is the largest coefficient at which
              the 20-character brand line still fits its box on a single line at
              every width; it caps at 3rem, the previous md:text-5xl.
            */}
            {/*
              The big greeting is a styled paragraph, not the heading: the <h1>
              below carries the page's primary keyword, which "Welcome to PASS
              The Excellence!" did not.
            */}
            <p className="animate-fade-in-down group text-[clamp(1.25rem,7.5cqw,3rem)] font-extrabold leading-tight">
              <span className="mb-1 inline-block p-2">
                Welcome to
                <span className="inline-block origin-[75%_75%] animate-on-parent-hover hover:animate-wave">
                  👋
                </span>
              </span>
              <br />
              {/*
                The box no longer takes a percentage width of its own - it fills
                the wrapper, so the fluid size above can be tuned against a
                single known width.
              */}
              <span className="block w-full md:w-[95%] lg:w-[95%]">
                <span className="block whitespace-nowrap rounded-lg bg-linear-to-r from-brand to-brand-soft px-2 py-2 text-center text-white">
                  PASS The Excellence!
                </span>
              </span>
            </p>

            <h1 className="animate-fade-in-down mt-3 p-2 text-lg font-bold md:max-w-2xl md:text-2xl">
              Online German Language Classes in Nepal — Learn A1 to B2 in Nepali
            </h1>

            <p className="animate-fade-in-down mx-auto max-w-xl p-2 text-sm font-semibold leading-relaxed md:mx-0 md:text-lg">
              Live online German classes from A1 to B2, taught in Nepali, with
              recordings of every class. A1 starts from रु 4,000.
            </p>

            <div className="animate-fade-in-left mt-4 flex flex-col items-center gap-4 lg:items-start xl:flex-row xl:items-start">
              <ContactNowButton
                text="Contact Now"
                icon={<IoCall aria-hidden />}
                href="/contact"
              />
              <OurCoursesButton
                text="Our Courses"
                imgSrc="/a1.jpg"
                href="/courses"
              />
            </div>
          </div>

          <div className="mt-4 flex w-full justify-center md:basis-[54%] md:justify-end lg:basis-[54%] lg:justify-end">
            <LandingVideo
              videoSrc="/PTEVideo.mp4"
              thumbnailSrc="/PTEThumbnail.png"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
