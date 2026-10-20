import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { IoLocation, IoMail } from "react-icons/io5";

import {
  CONTACT,
  COURSE_FOOTER_LINKS,
  FOOTER_LINKS,
  SITE,
  SOCIALS,
} from "@/lib/constants/site";

/**
 * Site footer.
 *
 * Column titles are styled paragraphs, not headings: the footer renders on
 * every page, and its headings used to appear in each page's outline.
 *
 * A server component: it has no state or event handlers, so nothing here needs
 * to ship to the browser. It previously carried a "use client" directive,
 * which pulled six react-icons families into the client bundle of every page.
 */

const SOCIAL_LINKS = [
  { label: "Facebook", Icon: FaFacebook, href: SOCIALS.facebook, hover: "hover:text-[#1877F2]" },
  { label: "Instagram", Icon: FaInstagram, href: SOCIALS.instagram, hover: "hover:text-[#E4405F]" },
  { label: "LinkedIn", Icon: FaLinkedin, href: SOCIALS.linkedin, hover: "hover:text-[#0A66C2]" },
  { label: "YouTube", Icon: FaYoutube, href: SOCIALS.youtube, hover: "hover:text-[#FF0000]" },
  { label: "TikTok", Icon: FaTiktok, href: SOCIALS.tiktok, hover: "hover:text-black dark:hover:text-white" },
  { label: "WhatsApp", Icon: FaWhatsapp, href: SOCIALS.whatsappGroup, hover: "hover:text-[#25D366]" },
];

const CONTACT_ITEMS = [
  {
    Icon: IoLocation,
    label: "Location",
    value: CONTACT.addressLocality,
    href: CONTACT.mapsHref,
    external: true,
  },
  {
    Icon: IoMail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    external: false,
  },
  {
    Icon: FaPhone,
    label: "Phone",
    value: CONTACT.phone,
    href: CONTACT.phoneHref,
    external: false,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gray-50 pb-2 pt-8 dark:bg-gray-900">
      <div className="relative z-10 mx-auto max-w-5xl px-4">
        <div className="mb-6 grid grid-cols-1 items-start gap-10 text-left md:grid-cols-3 md:items-center md:text-center">
          {/* Brand */}
          <div className="w-full space-y-6">
            <div>
              <p className="text-2xl font-extrabold text-gray-900 dark:text-white">
                PASS The <span className="text-brand">Excellence</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {SITE.shortDescription}
              </p>
            </div>

            <ul className="flex justify-start gap-3 md:justify-center">
              {SOCIAL_LINKS.map(({ label, Icon, href, hover }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE.name} on ${label} (opens in a new tab)`}
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm transition-all hover:-translate-y-1 dark:bg-gray-800 dark:text-gray-400 ${hover}`}
                  >
                    <Icon size={18} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="w-full text-left md:text-center">
            <p className="mb-6 text-lg font-bold text-gray-900 dark:text-white">
              Quick Links
            </p>
            <ul className="space-y-4">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-600 transition-colors hover:text-brand dark:text-gray-400 md:justify-center"
                  >
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-brand opacity-0 transition-opacity group-hover:opacity-100"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="w-full text-left md:flex md:justify-center">
            <div className="max-w-xs">
              <p className="mb-6 text-lg font-bold text-gray-900 dark:text-white">
                Contact Us
              </p>

              <ul className="space-y-5">
                {CONTACT_ITEMS.map(({ Icon, label, value, href, external }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon size={15} aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {label}
                      </p>
                      <a
                        href={href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-xs text-gray-600 transition-colors hover:text-brand dark:text-gray-400"
                      >
                        {value}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/*
          Sitewide links to the course level pages and the free tools. These
          give the commercial pages crawl priority from every page on the site
          and reinforce the terms each one targets.
        */}
        <nav
          aria-label="Courses and resources"
          className="border-t border-gray-200 py-6 dark:border-gray-800"
        >
          <p className="mb-4 text-center text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            German Courses &amp; Free Resources
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {COURSE_FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-gray-600 underline-offset-4 transition-colors hover:text-brand hover:underline dark:text-gray-400"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-center border-t border-gray-200 p-3 dark:border-gray-800">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            &copy; {currentYear} PASS The Excellence. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
