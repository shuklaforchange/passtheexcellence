"use client";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { cn } from "@/lib/utils";

interface OurCoursesButtonProps {
  text: string;
  imgSrc: string;
  href?: string;
  className?: string;
}

const OurCoursesButton: React.FC<OurCoursesButtonProps> = ({
  text,
  imgSrc,
  href = "/",
  className,
}) => {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center gap-3 sm:gap-3",
        "px-2.5 py-2 sm:px-4 sm:py-2.5 xl:px-5 xl:py-3",
        "rounded-full",
        "bg-[#5227FF]",
        "text-white",
        "border border-white/10",
        "shadow-[0_8px_30px_-10px_rgba(82,39,255,0.6)]",
        "hover:shadow-[0_12px_40px_-10px_rgba(82,39,255,0.85)]",
        "transition-all duration-300 ease-out",
        className
      )}
    >
      {/* Avatar */}
      <div className="relative w-9 h-9 sm:w-10 sm:h-10 xl:w-11 xl:h-11 shrink-0 rounded-full overflow-hidden border-2 border-white/20 bg-white/10 shadow-inner">
        <Image
          src={imgSrc}
          alt=""
          fill
          sizes="48px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span className="text-sm sm:text-base font-semibold tracking-wide drop-shadow">
          {text}
        </span>
        <span className="text-[10px] sm:text-xs text-indigo-100 font-medium opacity-90 group-hover:opacity-100 transition-opacity">
          Start Your Journey
        </span>
      </div>

      {/* Arrow */}
      <div className="ml-auto flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 xl:w-12 xl:h-12 rounded-full bg-white/10 group-hover:bg-white/20 transition-all duration-300 group-hover:translate-x-1">
        <FiArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </div>
    </Link>
  );
};

export default OurCoursesButton;
