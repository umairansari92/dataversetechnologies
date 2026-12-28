"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/services")
    return (
      <Link
        href="/"
        className={cn(
          "inline-flex items-center gap-2 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400",
          className,
        )}
        aria-label={siteConfig.name + " home"}
      >
        <Image
          src="/home/dataverse.svg"
          alt=""
          width={44}
          height={30}
          unoptimized
          className="w-9 sm:w-11"
        />
        <span className="font-display text-[1.2rem] font-bold tracking-[-.05em] text-white sm:text-2xl">
          DataVerse
        </span>
      </Link>
    );
  return (
    <Link
      href="/"
      className={cn(
        "focus-visible:ring-brand-sky focus-visible:ring-offset-brand-midnight inline-flex items-center gap-3 rounded-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        className,
      )}
      aria-label={`${siteConfig.name} — Home`}
    >
      <span
        aria-hidden="true"
        className="border-brand-sky/40 bg-brand-navy inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 6.5L12 2L20 6.5V17.5L12 22L4 17.5V6.5Z"
            stroke="#38BDF8"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9 9.5H13C14.6569 9.5 16 10.6193 16 12C16 13.3807 14.6569 14.5 13 14.5H9V9.5Z"
            stroke="#F8FAFC"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-brand-white text-base font-bold tracking-tight whitespace-nowrap sm:text-lg">
        DataVerse <span className="text-brand-slate font-medium">Technologies</span>
      </span>
    </Link>
  );
}
