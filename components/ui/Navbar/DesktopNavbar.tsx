"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ModeToggle from "../ToggleTheme";
import Updates from "@/components/ui/Updates";

export default function DesktopNavbar() {
  const pathname = usePathname();

  const links = [
    { name: "Courses", href: "/courses" },
    { name: "Enroll", href: "/enroll" },
    { name: "Study", href: "/study" },
    { name: "Quiz", href: "/quiz" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];
  const NewUpdates = [
    {
      id: 1,
      date: "April 29, 2026",
      title: "Demo Class for New Batches!",
      description:
        "We are conductiong demo classes for out new A2, B1, and B2 classes on 29th of April, 2026. ",
    },
        {
      id: 2,
      date: "May 1, 2026",
      title: "New Batches Starting Soon!",
      description:
        "We are launching our new A2, B1 and B2 classes from 1st of May, 2026. You can joing the demo clas on 29th of April and enroll for the paid classes starting from 1st of May.",
    },
    {
      id: 3,
      date: "Feb 24, 2025",
      title: "New Classes Launching Soon!",
      description:
        "We are launching New A1, A2, B1 Classes and B1 exam preparation classes from 26th of February",
    },
    {
      id: 4,
      date: "Dec 29, 2025",
      title: "A2 12th Batch Classes starting!",
      description:
        "We had conducted the demo class for our 12th German A2 classes recently, More than 25+ students have already enrolled for the classes and the paid classes are starting from today evening.",
    },
    {
      id: 5,
      date: "Jan 1, 2026",
      title: "PASS THE EXCELLENCE is Live!",
      description:
        "Our website is now live on passtheexcellence.com. Explore our courses and enroll today to start your learning journey with us. Happy New Year 2026!",
    },
    {
      id: 6,
      date: "Dec 30, 2025",
      title: "2000+ active Students in Our Community",
      description:
        "We are now a community of over 2000 active german learners. You too can be a part of this thriving community, just drop a message on our WhatsApp.",
    },
  ];

  return (
    <nav className="backdrop-blur-xl border-b border-white/20 shadow-lg fixed top-0 left-0 w-full z-50">
      <div className="w-full mx-auto flex items-center justify-between px-4 lg:px-6 xl:px-10 ">
        <Link
          href={"/"}
          className="flex flex-row text-lg lg:text-xl xl:text-2xl font-extrabold drop-shadow-lg font-inter"
        >
          <Image
            src="/Ptelogo.png"
            alt="PassTheExcellence Logo"
            width={100}
            height={50}
            priority
            className="block dark:hidden"
          />
          <Image
            src="/ptelogo3.png"
            alt="PassTheExcellence Logo"
            width={100}
            height={50}
            priority
            className="hidden dark:block"
          />
        </Link>
        <Updates updates={NewUpdates} />

        <ul className="flex items-center gap-4 lg:gap-6 xl:gap-10 text-sm lg:text-base xl:text-lg font-medium">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <li key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className={`transition-colors duration-300 ${
                    isActive
                      ? "text-[#5227FF] font-semibold"
                      : "hover:text-[#5227FF]"
                  }`}
                >
                  {link.name}
                </Link>

                <span
                  className={`absolute left-0 -bottom-1 h-[3px] w-full bg-[#5227FF] rounded-full transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "origin-left scale-x-100"
                      : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
                  }`}
                ></span>
              </li>
            );
          })}

          <ModeToggle />
        </ul>
      </div>
    </nav>
  );
}
