"use client";

import { MessagesSquare } from "lucide-react";
import { usePathname } from "next/navigation";
import { ProjectBrief } from "@/components/public/home/project-brief";
import Link from "next/link";
import { BrandMark } from "@/components/layout/brand-mark";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { primaryNavigationLinks } from "@/lib/site-config";

const homepageLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];
export function SiteHeader() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const isServicesPage = pathname === "/services";
  const navigation = isHomepage ? homepageLinks : primaryNavigationLinks;
  return (
    <header className="bg-brand-midnight/95 sticky top-0 z-40 border-b border-white/10 backdrop-blur-sm">
      <Container
        className={
          isHomepage || isServicesPage
            ? "relative flex h-17 items-center justify-between gap-3 px-[5.5%] lg:h-20 lg:px-8"
            : "relative flex h-18 items-center justify-between gap-6"
        }
      >
        <BrandMark />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.map((navigationLink) => (
            <Link
              key={navigationLink.href}
              href={navigationLink.href}
              aria-current={
                isServicesPage && navigationLink.href === pathname ? "page" : undefined
              }
              className="aria-[current=page]:text-brand-white aria-[current=page]:decoration-brand-sky text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky focus-visible:ring-offset-brand-midnight rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none aria-[current=page]:underline aria-[current=page]:underline-offset-8"
            >
              {navigationLink.label}
            </Link>
          ))}
        </nav>

        {isHomepage ? (
          <div className="ml-auto lg:ml-0">
            <ProjectBrief placement="navigation" />
          </div>
        ) : isServicesPage ? (
          <Link
            href="/contact"
            className={getButtonClassName({
              variant: "outline",
              className: "ml-auto rounded-xl px-3 sm:px-4 lg:ml-0",
            })}
          >
            <MessagesSquare size={16} className="hidden sm:block" aria-hidden="true" />
            Let’s talk
          </Link>
        ) : (
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className={getButtonClassName({ variant: "primary", size: "sm" })}
            >
              Discuss Your Project
            </Link>
          </div>
        )}

        <MobileNavigation
          links={navigation}
          ctaLabel="Discuss Your Project"
          ctaHref="/contact"
        />
      </Container>
    </header>
  );
}
