"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ModeToggle from "../ToggleTheme";
import Updates from "@/components/Updates";

export default function DesktopNavbar() {
  const pathname = usePathname();

  const links = [
    { name: "Courses", href: "/courses" },
    { name: "Enroll", href: "/enroll" },
    { name: "Study", href: "/study" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];
  const NewUpdates = [
    {
      id: 1,
      date: "Oct 24, 2023",
      title: "Quarterly Report Released",
      description:
        "Our Q3 performance exceeded expectations with a 20% growth in reach.",
    },
    {
      id: 2,
      date: "Oct 20, 2023",
      title: "New Office in London",
      description:
        "We are excited to announce our expansion into the UK market.",
    },
    {
      id: 3,
      date: "Oct 24, 2023",
      title: "Quarterly Report Released",
      description:
        "Our Q3 performance exceeded expectations with a 20% growth in reach.",
    },
    {
      id: 4,
      date: "Oct 20, 2023",
      title: "New Office in London",
      description:
        "We are excited to announce our expansion into the UK market.",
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
