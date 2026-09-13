"use client";

import { FaQuoteLeft } from "react-icons/fa";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import GoogleRating from "@/components/home/GoogleRating";
import { SOCIALS } from "@/lib/constants/site";
import { TESTIMONIALS } from "@/lib/data/testimonials";

import "swiper/css";
import "swiper/css/pagination";

/**
 * Student testimonial carousel.
 *
 * The review text lives in lib/data/testimonials. Framer Motion was previously
 * used to fade in the heading and each slide; Swiper already animates the
 * slides, so those wrappers were removed.
 */
export default function Testimonials() {
  return (
    <section
      className="relative w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
            Testimonials
          </span>
          <h2
            id="testimonials-heading"
            className="mb-6 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl"
          >
            Student <span className="text-brand">Success Stories</span>
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm text-gray-600 dark:text-gray-300 sm:text-base lg:text-lg">
            Hear from our students who have successfully started their German
            language journey with us.
          </p>
        </div>

        <div className="relative px-2 sm:px-12">
          <button
            type="button"
            aria-label="Previous testimonial"
            className="swiper-button-prev-custom absolute left-0 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 shadow-lg transition-all duration-300 hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white md:flex"
          >
            <HiArrowLeft className="h-6 w-6" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            className="swiper-button-next-custom absolute right-0 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 shadow-lg transition-all duration-300 hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white md:flex"
          >
            <HiArrowRight className="h-6 w-6" aria-hidden />
          </button>

          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            loop
            autoplay={{
              delay: 6000,
              disableOnInteraction: false,
              // Stop rotating while a viewer is reading or tabbing through.
              pauseOnMouseEnter: true,
            }}
            spaceBetween={30}
            a11y={{
              prevSlideMessage: "Previous testimonial",
              nextSlideMessage: "Next testimonial",
            }}
            pagination={{
              clickable: true,
              bulletActiveClass: "bg-brand w-8 rounded-full",
              bulletClass:
                "inline-block w-2 h-2 bg-gray-300 rounded-full mx-1 transition-all duration-300",
            }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            grabCursor
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-16"
          >
            {TESTIMONIALS.map((item) => (
              <SwiperSlide key={item.index} className="h-auto">
                <figure className="group flex h-full flex-col rounded-[2rem] border border-gray-200 bg-white py-8 pl-8 pr-4 shadow-lg transition-all duration-500 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">
                  <div className="mb-6">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand transition-transform duration-300 group-hover:scale-110">
                      <FaQuoteLeft className="text-xl" aria-hidden />
                    </span>

                    <blockquote className="custom-scrollbar mb-6 max-h-[200px] flex-grow overflow-y-auto pr-2 leading-relaxed text-gray-600 dark:text-gray-300">
                      {item.text}
                    </blockquote>
                  </div>

                  <figcaption className="mt-auto flex items-center gap-4 border-t border-gray-100 pt-6 dark:border-gray-800">
                    <span
                      aria-hidden
                      className="h-12 w-12 rounded-full bg-brand p-[2px]"
                    >
                      <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white text-lg font-bold text-brand dark:bg-gray-900">
                        {item.name.charAt(0)}
                      </span>
                    </span>
                    <span>
                      <span className="block font-bold text-gray-900 transition-colors group-hover:text-brand dark:text-white">
                        {item.name}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Student
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-16 flex flex-col items-center justify-center gap-8">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/30 p-6 text-center backdrop-blur-md dark:bg-white/5">
            <h3 className="mb-2 text-2xl font-semibold text-gray-900 dark:text-white">
              5 Stars Rating on Google
            </h3>
            <div className="p-2">
              <GoogleRating />
            </div>
          </div>

          <a
            href={SOCIALS.googleReviewCta}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-xl border border-gray-200 bg-white/50 px-8 py-4 font-semibold text-gray-800 shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white hover:shadow-brand/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            {/*
              Inline SVG rather than a hotlinked gstatic PNG: one fewer
              cross-origin request, and it cannot 404 if Google moves the file.
            */}
            <svg
              viewBox="0 0 48 48"
              className="h-6 w-6 transition-all group-hover:brightness-0 group-hover:invert"
              aria-hidden
            >
              <path
                fill="#FFC107"
                d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"
              />
              <path
                fill="#FF3D00"
                d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 41.2 44 36 44 24c0-1.3-.1-2.6-.4-3.9z"
              />
            </svg>
            Review Us on Google
          </a>
        </div>
      </div>
    </section>
  );
}
