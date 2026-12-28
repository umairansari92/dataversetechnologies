import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-display inline-flex items-center gap-2.5 rounded text-[1.25rem] font-bold tracking-[-.05em] text-white sm:text-[1.52rem]",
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
      DataVerse
    </Link>
  );
}
