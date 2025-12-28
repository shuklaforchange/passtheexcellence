"use client";
import Link from "next/link";
import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { cn } from "@/lib/utils";

interface ContactNowButtonProps {
  text: string;
  icon: React.ReactNode;
  href?: string;
  className?: string;
}

const ContactNowButton: React.FC<ContactNowButtonProps> = ({
  text,
  icon,
  href = "/",
  className,
}) => {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center gap-3 sm:gap-4",
        "px-2.5 py-2 sm:px-4 sm:py-2.5 xl:px-5 xl:py-3",
        "rounded-full",
        "bg-white dark:bg-white/5",
        "text-[#5227FF] dark:text-white",
        "border border-[#5227FF]/20 dark:border-gray-600",
        "shadow-[0_6px_20px_-10px_rgba(82,39,255,0.35)]",
        "hover:shadow-[0_10px_30px_-10px_rgba(82,39,255,0.55)]",
        "transition-all duration-300 ease-out",
        className
      )}
    >
      {/* Left Icon */}
      <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 xl:w-11 xl:h-11 shrink-0 rounded-full border border-[#5227FF]/10 dark:border-white/10 bg-[#5227FF]/5 dark:bg-white/10 shadow-inner">
        <div className="text-lg sm:text-xl transition-transform duration-500 group-hover:scale-110">
          {icon}
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span className="text-sm sm:text-base font-semibold tracking-wide">
          {text}
        </span>
        <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-300 font-medium opacity-90 group-hover:opacity-100 transition-opacity">
          We&apos;re here to help
        </span>
      </div>

      {/* Arrow */}
      <div className="ml-auto flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 xl:w-11 xl:h-11 rounded-full bg-[#5227FF]/5 dark:bg-white/10 group-hover:bg-[#5227FF]/10 dark:group-hover:bg-white/20 transition-all duration-300 group-hover:translate-x-1">
        <FiArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </div>
    </Link>
  );
};

export default ContactNowButton;
