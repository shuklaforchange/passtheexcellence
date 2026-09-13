import Image from "next/image";
import { FaFacebook, FaGoogle, FaTiktok, FaWhatsapp } from "react-icons/fa";

import learnGermanInNepali from "@/public/lgin.jpg";
import { SOCIALS } from "@/lib/constants/site";

/**
 * Community call-to-action band.
 *
 * Was a client component purely for a one-shot Framer Motion fade-in. Static
 * markup with a CSS entrance keeps the same look and ships no JavaScript.
 */

const CHANNELS = [
  {
    label: "Facebook Group",
    href: SOCIALS.facebookGroup,
    Icon: FaFacebook,
    className:
      "bg-[#1877F2]/10 hover:bg-[#1877F2] text-[#1877F2] hover:text-white border-[#1877F2]/20 hover:border-[#1877F2] hover:shadow-[#1877F2]/30",
  },
  {
    label: "WhatsApp Group",
    href: SOCIALS.whatsappGroup,
    Icon: FaWhatsapp,
    className:
      "bg-[#25D366]/10 hover:bg-[#25D366] text-[#25D366] hover:text-white border-[#25D366]/20 hover:border-[#25D366] hover:shadow-[#25D366]/30",
  },
  {
    label: "Google Reviews",
    href: SOCIALS.googleReviews,
    Icon: FaGoogle,
    className:
      "bg-[#DB4437]/10 hover:bg-[#DB4437] text-[#DB4437] hover:text-white border-[#DB4437]/20 hover:border-[#DB4437] hover:shadow-[#DB4437]/30",
  },
  {
    label: "TikTok",
    href: SOCIALS.tiktok,
    Icon: FaTiktok,
    className:
      "bg-black/5 dark:bg-white/5 hover:bg-black dark:hover:bg-white text-gray-900 dark:text-white hover:text-white dark:hover:text-black border-gray-200 dark:border-white/10 hover:border-black dark:hover:border-white hover:shadow-gray-500/30",
  },
];

export default function Community() {
  return (
    <section
      className="relative w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      aria-labelledby="community-heading"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-center overflow-hidden rounded-[2.5rem] border border-gray-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900 lg:flex-row">
        <div className="relative h-[300px] w-full overflow-hidden sm:h-[400px] lg:h-[500px] lg:w-1/2 xl:h-[600px]">
          <Image
            src={learnGermanInNepali}
            alt="Students learning German together in an online class"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        <div className="flex w-full flex-col justify-center bg-white p-8 sm:p-10 lg:w-1/2 lg:p-16 dark:bg-[#121212]">
          <div className="mb-8 sm:mb-10">
            <span className="mb-4 inline-block rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
              Join Our Community
            </span>
            <h2
              id="community-heading"
              className="mb-6 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl"
            >
              Connect with Learners <br />
              <span className="text-brand">Across Nepal</span>
            </h2>
            <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Be part of the largest German Language Learners Community in
              Nepal. Get access to free study materials, latest updates, and
              connect with fellow students.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {CHANNELS.map(({ label, href, Icon, className }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-center gap-3 rounded-xl border px-6 py-4 font-semibold transition-all duration-300 hover:shadow-lg ${className}`}
                >
                  <Icon
                    className="text-xl transition-transform group-hover:scale-110"
                    aria-hidden
                  />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
