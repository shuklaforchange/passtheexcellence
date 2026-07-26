"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { AiFillTikTok } from "react-icons/ai";
import { usePathname } from "next/navigation";
import ModeToggle from "../ToggleTheme";
import Image from "next/image";
import Updates from "@/components/ui/Updates";

export default function MobileNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { name: "Courses", href: "/courses" },
    { name: "Enroll", href: "/enroll" },
    { name: "Study", href: "/study" },
    { name: "Blogs", href: "/blogs" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];
  const NewUpdates = [
    {
      id: 1,
      date: "July 23, 2026",
      title: "A1 Demo Class",
      description:
        "Join our German A1 demo class at 6pm on July 23, 2026, to experience our teaching style and curriculum. You can pay and join our paid classes after the demo.",
    },
    {
      id: 2,
      date: "April 29, 2026",
      title: "Demo Class for New Batches!",
      description:
        "We are conductiong demo classes for out new A2, B1, and B2 classes on 29th of April, 2026. ",
    },
    {
      id: 3,
      date: "May 1, 2026",
      title: "New Batches Starting Soon!",
      description:
        "We are launching our new A2, B1 and B2 classes from 1st of May, 2026. You can joing the demo clas on 29th of April and enroll for the paid classes starting from 1st of May.",
    },
    {
      id: 4,
      date: "Feb 24, 2025",
      title: "New Classes Launching Soon!",
      description:
        "We are launching New A1, A2, B1 Classes and B1 exam preparation classes from 26th of February",
    },
    {
      id: 5,
      date: "Dec 29, 2025",
      title: "A2 12th Batch Classes starting!",
      description:
        "We had conducted the demo class for our 12th German A2 classes recently, More than 25+ students have already enrolled for the classes and the paid classes are starting from today evening.",
    },
  ];
  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-5 py-1 flex items-center justify-between backdrop-blur-xl border-b border-white/20 shadow-lg transition-all duration-300">
        <Link
          href={"/"}
          className="flex flex-row text-lg lg:text-xl xl:text-2xl font-extrabold drop-shadow-lg font-inter"
        >
          <Image
            src="/Ptelogo.png"
            alt="PassTheExcellence Logo"
            width={80}
            height={35}
            priority
            className="block dark:hidden"
          />
          <Image
            src="/ptelogo3.png"
            alt="PassTheExcellence Logo"
            width={80}
            height={35}
            priority
            className="hidden dark:block"
          />
        </Link>
        <Updates updates={NewUpdates} />
        <div className="flex items-center gap-4">
          <ModeToggle />

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-controls="mobile-menu"
            aria-expanded={open}
            className="p-2 rounded-md hover:bg-white/10 transition-colors"
          >
            <FiMenu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-y-0 right-0 w-full sm:w-80 bg-background/80 backdrop-blur-2xl border-l border-white/20 z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/20">
          <h2 className="text-lg font-bold">Menu</h2>
          <button
            ref={closeBtnRef}
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="p-2 rounded-md hover:bg-white/10 transition-colors"
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="flex flex-col items-center justify-between">
          {/* Navigation Links */}
          <ul className="flex flex-col p-6 gap-2">
            {links.map((link) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-[#5227FF]/10 text-[#5227FF] font-semibold"
                        : "hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="p-6 border-t border-white/20">
            <div className="flex justify-center gap-6 mb-6">
              <a
                href="https://www.facebook.com/passtheexcellencenepal"
                className="text-muted-foreground hover:text-[#5227FF] transition-colors"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="https://chat.whatsapp.com/Er8mb80kuyh9HjKaMpE9BF"
                className="text-muted-foreground hover:text-[#5227FF] transition-colors"
              >
                <RiWhatsappFill size={20} />
              </a>
              <a
                href="https://www.youtube.com/@LearnGermanInNepali-2024"
                className="text-muted-foreground hover:text-[#5227FF] transition-colors"
              >
                <FaYoutube size={20} />
              </a>
              <a
                href="https://www.tiktok.com/@learngermaninnepal?_r=1&_t=ZS-92bDNz2Rp5h"
                className="text-muted-foreground hover:text-[#5227FF] transition-colors"
              >
                <AiFillTikTok size={20} />
              </a>
            </div>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block w-full py-3 text-center bg-[#5227FF] text-white font-bold rounded-xl hover:bg-[#4520d4] transition-colors shadow-lg shadow-[#5227FF]/20"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
