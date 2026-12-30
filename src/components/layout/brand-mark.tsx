import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-display text-foreground inline-flex items-center gap-2.5 rounded text-[1.25rem] font-bold tracking-[-.05em] sm:text-[1.52rem]",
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
        className="w-9 sm:w-12"
      />
      <span className="text-[1.06rem] leading-tight font-extrabold sm:text-[1.3rem]">
        DataVerse{" "}
        <span className="block font-sans text-[0.68rem] font-semibold tracking-[.02em] sm:text-[0.845rem]">
          Technologies
        </span>
      </span>
    </Link>
  );
}
