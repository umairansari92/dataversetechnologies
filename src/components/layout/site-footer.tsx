import Link from "next/link";
import { ArrowUp } from "lucide-react";
import {
  primaryNavigationLinks,
  serviceDivisions,
  siteConfig,
} from "@/lib/site-config";
import { sectors } from "@/lib/markets";
import { BrandMark } from "./brand-mark";
const links = [
  {
    title: "Services",
    items: serviceDivisions.map(({ id, title }) => ({
      href: "/services#division-" + id,
      label: title,
    })),
  },
  { title: "Company", items: primaryNavigationLinks },
  {
    title: "Industries",
    items: sectors.map(({ title, id }) => ({
      label: title,
      href: "/industries#" + id,
    })),
  },
  {
    title: "Discover",
    items: [
      { href: "/process", label: "Our Process" },
      { href: "/interactive-demos", label: "Interactive Demos" },
      { href: "/founder", label: "Founder" },
      { href: "https://github.com/umairansari92", label: "Founder on GitHub" },
    ],
  },
];
export function SiteFooter() {
  const contact = siteConfig.provisionalContact;
  return (
    <footer className="border-foreground/15 text-detail border-t bg-[var(--background-secondary)] text-sm">
      <div className="frame">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 py-14 md:grid-cols-4 lg:grid-cols-[1.8fr_repeat(4,1fr)]">
          <div className="col-span-full lg:col-auto">
            <BrandMark />
            <p className="text-muted mt-4 mb-5">{siteConfig.slogan}</p>
            <p className="mb-4 max-w-xs text-sm">
              Founder-led software development, AI and automation. Based in Karachi,
              Pakistan. Working worldwide.
            </p>
            <a
              className="hover:text-accent block min-h-10 [overflow-wrap:anywhere]"
              href={"mailto:" + contact.email}
            >
              {contact.email}
            </a>
            <a
              href={contact.whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent inline-block min-h-10"
            >
              WhatsApp · {contact.phoneDisplay}
            </a>
            {contact.isVerifiedForProduction && (
              <div className="flex gap-5">
                <a href={contact.gitHubUrl}>GitHub</a>
                <a href={contact.linkedInUrl}>LinkedIn</a>
              </div>
            )}
          </div>
          {links.map(({ title, items }) => (
            <nav key={title} aria-label={"Footer " + title}>
              <h2 className="text-foreground mb-3 text-base font-semibold">{title}</h2>
              {items.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="hover:text-accent flex min-h-10 items-center"
                >
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="border-foreground/15 text-muted flex flex-wrap items-center justify-between gap-x-6 border-t py-6 text-[.82rem]">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <div className="flex items-center gap-5 py-3">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <a href="#main-content" className="inline-flex min-h-11 items-center gap-2">
              Back to top <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
