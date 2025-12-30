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
        <div className="grid grid-cols-1 md:grid-cols-3 place-items-center mb-6">
          {/* Brand Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                PASS The <span className="text-[#5227FF]">Excellence</span>
              </h2>
              <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                The leading Online German Language institute in Nepal.
                Empowering students with world class German language education.
              </p>
            </div>

            <div className="flex gap-3">
              {[
                {
                  icon: FaFacebook,
                  href: "https://www.facebook.com/passtheexcellencenepal",
                  color: "hover:text-[#1877F2]",
                  darkColor: "dark:hover:text-[#1877F2]",
                },
                {
                  icon: FaInstagram,
                  href: "https://www.instagram.com/passtheexcellence/",
                  color: "hover:text-[#E4405F]",
                  darkColor: "dark:hover:text-[#E4405F]",
                },
                {
                  icon: FaLinkedin,
                  href: "https://www.linkedin.com/company/pass-the-excellence/",
                  color: "hover:text-[#0A66C2]",
                  darkColor: "dark:hover:text-[#0A66C2]",
                },
                {
                  icon: FaYoutube,
                  href: "https://www.youtube.com/@LearnGermanInNepali-2024",
                  color: "hover:text-[#FF0000]",
                  darkColor: "dark:hover:text-[#FF0000]",
                },
                {
                  icon: FaTiktok,
                  href: "https://www.tiktok.com/@learngermaninnepal?_r=1&_t=ZS-92bDNz2Rp5h",
                  color: "hover:text-black",
                  darkColor: "dark:hover:text-white",
                },
                {
                  icon: FaWhatsapp,
                  href: "https://chat.whatsapp.com/Er8mb80kuyh9HjKaMpE9BF",
                  color: "hover:text-[#25D366]",
                  darkColor: "dark:hover:text-[#25D366]",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-500 dark:text-gray-400 transition-all hover:-translate-y-1 ${
                    social.color
                  } ${social.darkColor || ""}`}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Courses", href: "/courses" },
                { label: "Contact", href: "/contact" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-[#5227FF] dark:hover:text-[#5227FF] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5227FF] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-7 h-7 rounded-full bg-[#5227FF]/10 flex items-center justify-center text-[#5227FF] flex-shrink-0">
                  <IoLocation size={15} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Location
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Kathmandu, Nepal
                  </p>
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
                    href="mailto:LearnGermanInNepali@gmail.com"
                    className="text-xs text-gray-600 dark:text-gray-400 hover:text-[#5227FF] transition-colors"
                  >
                    LearnGermanInNepali@gmail.com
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
                    className="text-xs text-gray-600 dark:text-gray-400 hover:text-[#5227FF] transition-colors"
                  >
                    +977-9808699330
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-2 flex flex-col md:flex-row justify-center items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            © {currentYear} PASS The Excellence. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
