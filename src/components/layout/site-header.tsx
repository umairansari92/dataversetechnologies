import Link from "next/link";
import { BrandMark } from "@/components/layout/brand-mark";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { primaryNavigationLinks } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="bg-brand-midnight/95 sticky top-0 z-40 border-b border-white/10 backdrop-blur-sm">
      <Container className="relative flex h-18 items-center justify-between gap-6">
        <BrandMark />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {primaryNavigationLinks.map((navigationLink) => (
            <Link
              key={navigationLink.href}
              href={navigationLink.href}
              className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky focus-visible:ring-offset-brand-midnight rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {navigationLink.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className={getButtonClassName({ variant: "primary", size: "sm" })}
          >
            Discuss Your Project
          </Link>
        </div>

        <MobileNavigation
          links={primaryNavigationLinks}
          ctaLabel="Discuss Your Project"
          ctaHref="/contact"
        />
      </Container>
    </header>
  );
}
