import Link from "next/link";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";
import { Container } from "@/components/ui/container";
import {
  primaryNavigationLinks,
  serviceDivisions,
  siteConfig,
} from "@/lib/site-config";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-midnight border-t border-white/10">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <BrandMark />
            <p className="text-brand-slate max-w-md text-sm leading-relaxed">
              {siteConfig.coreMessage} Operating from {siteConfig.founder.location},
              delivering web development, AI solutions, and business automation.
            </p>
            <p className="text-brand-sky text-xs font-semibold tracking-[0.16em] uppercase">
              {siteConfig.slogan}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-brand-white text-sm font-semibold">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {primaryNavigationLinks.map((navigationLink) => (
                <li key={navigationLink.href}>
                  <Link
                    href={navigationLink.href}
                    className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {navigationLink.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/founder"
                  className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  Founder
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-brand-white text-sm font-semibold">
              Divisions
            </h3>
            <ul className="mt-4 space-y-3">
              {serviceDivisions.map((division) => (
                <li key={division.id}>
                  <Link
                    href={`/services#division-${division.id}`}
                    className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {division.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-brand-white text-sm font-semibold">
              Connect
            </h3>
            <p className="text-brand-slate mt-4 text-xs">
              Provisional details retained from legacy site (verification pending).
            </p>
            <ul className="mt-3 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.provisionalContact.email}`}
                  className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky inline-flex items-center gap-2 rounded-sm break-all transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.provisionalContact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.provisionalContact.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky inline-flex items-center gap-2 rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.provisionalContact.phoneDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <a
                href={siteConfig.provisionalContact.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-slate hover:text-brand-sky transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.provisionalContact.gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-slate hover:text-brand-sky transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="text-brand-slate mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-brand-white focus-visible:ring-brand-sky rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-brand-white focus-visible:ring-brand-sky rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
