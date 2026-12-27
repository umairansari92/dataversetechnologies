"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { getButtonClassName } from "@/components/ui/button";
import type { NavigationLink } from "@/lib/site-config";

export interface MobileNavigationProps {
  links: readonly NavigationLink[];
  ctaLabel: string;
  ctaHref: string;
}

export function MobileNavigation({ links, ctaLabel, ctaHref }: MobileNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsMenuOpen((previousState) => !previousState)}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation-panel"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="text-brand-white focus-visible:ring-brand-sky focus-visible:ring-offset-brand-midnight inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        {isMenuOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isMenuOpen ? (
        <div
          id="mobile-navigation-panel"
          className="bg-brand-midnight absolute top-full right-0 left-0 border-b border-white/10 px-6 pt-3 pb-6 shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {links.map((navigationLink) => (
              <Link
                key={navigationLink.href}
                href={navigationLink.href}
                onClick={closeMenu}
                className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:outline-none"
              >
                {navigationLink.label}
              </Link>
            ))}
            <div className="mt-3 border-t border-white/10 pt-4">
              <Link
                href={ctaHref}
                onClick={closeMenu}
                className={getButtonClassName({
                  variant: "primary",
                  size: "md",
                  className: "w-full",
                })}
              >
                {ctaLabel}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
