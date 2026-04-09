"use client";

import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { IoMail, IoLocation } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-50 dark:bg-gray-900 pt-8 pb-2 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-start text-left md:items-center md:text-center gap-10 mb-6">
          {/* BRAND SECTION */}
          <div className="space-y-6 w-full">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                PASS The <span className="text-[#5227FF]">Excellence</span>
              </h2>
              <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                The leading Online German Language institute in Nepal.
                Empowering students with world class German language education.
              </p>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex gap-3 justify-start md:justify-center">
              {[
                {
                  icon: FaFacebook,
                  href: "https://www.facebook.com/passtheexcellencenepal",
                  color: "hover:text-[#1877F2]",
                },
                {
                  icon: FaInstagram,
                  href: "https://www.instagram.com/passtheexcellence/",
                  color: "hover:text-[#E4405F]",
                },
                {
                  icon: FaLinkedin,
                  href: "https://www.linkedin.com/company/pass-the-excellence/",
                  color: "hover:text-[#0A66C2]",
                },
                {
                  icon: FaYoutube,
                  href: "https://www.youtube.com/@LearnGermanInNepali-2024",
                  color: "hover:text-[#FF0000]",
                },
                {
                  icon: FaTiktok,
                  href: "https://www.tiktok.com/@learngermaninnepal",
                  color: "hover:text-black dark:hover:text-white",
                },
                {
                  icon: FaWhatsapp,
                  href: "https://chat.whatsapp.com/Er8mb80kuyh9HjKaMpE9BF",
                  color: "hover:text-[#25D366]",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-500 dark:text-gray-400 transition-all hover:-translate-y-1 ${social.color}`}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="w-full text-left md:text-center">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Courses", href: "/courses" },
                // { label: "Tools", href: "/tools" },
                { label: "Contact", href: "/contact" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-[#5227FF] transition-colors flex items-center gap-2 group md:justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5227FF] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          {/* CONTACT */}
          <div className="w-full text-left md:flex md:justify-center">
            <div className="max-w-xs">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                Contact Us
              </h3>

              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#5227FF]/10 flex items-center justify-center text-[#5227FF] flex-shrink-0">
                    <IoLocation size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Location
                    </p>
                    <a
                      href="https://maps.app.goo.gl/jxvvygGg1LHnOTEaY"
                      className="text-xs text-gray-600 dark:text-gray-400 hover:text-[#5227FF]"
                    >
                      New Baneshwor,Kathmandu
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#5227FF]/10 flex items-center justify-center text-[#5227FF] flex-shrink-0">
                    <IoMail size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Email
                    </p>
                    <a
                      href="mailto:learngermaninnepali@gmail.com"
                      className="text-xs text-gray-600 dark:text-gray-400 hover:text-[#5227FF]"
                    >
                      passtheexcellence75@gmail.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#5227FF]/10 flex items-center justify-center text-[#5227FF] flex-shrink-0">
                    <FaPhone size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Phone
                    </p>
                    <a
                      href="tel:+9779808699330"
                      className="text-xs text-gray-600 dark:text-gray-400 hover:text-[#5227FF]"
                    >
                      +977-9808699330
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-200 dark:border-gray-800 p-3 flex justify-center items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            © {currentYear} PASS The Excellence. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
