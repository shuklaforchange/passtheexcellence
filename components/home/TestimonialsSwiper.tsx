"use client";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import TestimonialCard from "@/components/home/TestimonialCard";
import { TESTIMONIALS } from "@/lib/data/testimonials";

import "swiper/css";
import "swiper/css/pagination";

/**
 * The interactive carousel. Loaded on demand by TestimonialsCarousel, so
 * Swiper's JavaScript and CSS stay out of the homepage's initial bundle.
 */
export default function TestimonialsSwiper() {
  return (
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
          <TestimonialCard item={item} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
