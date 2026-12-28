import Link from "next/link";
import { ArrowUp } from "lucide-react";
import {
  primaryNavigationLinks,
  serviceDivisions,
  siteConfig,
} from "@/lib/site-config";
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
    title: "Discover",
    items: [
      { href: "/industries", label: "Industries" },
      { href: "/portfolio", label: "Portfolio" },
      { href: "/founder", label: "Founder" },
      { href: "/insights", label: "Insights" },
      { href: "/#lab", label: "Experience lab" },
    ],
  },
];
export function SiteFooter() {
  const contact = siteConfig.provisionalContact;
  return (
    <footer className="border-t border-white/15 bg-[var(--background-secondary)] text-sm text-slate-300">
      <div className="frame">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 py-14 md:grid-cols-3 lg:grid-cols-[2fr_1.2fr_1fr_1fr]">
          <div className="col-span-full lg:col-auto">
            <BrandMark />
            <p className="mt-4 mb-5 text-slate-400">{siteConfig.slogan}</p>
            <a
              className="block min-h-10 [overflow-wrap:anywhere] hover:text-sky-300"
              href={"mailto:" + contact.email}
            >
              {contact.email}
            </a>
            <a
              href={contact.whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block min-h-10 hover:text-sky-300"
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
              <h2 className="mb-3 text-base font-semibold text-white">{title}</h2>
              {items.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex min-h-10 items-center hover:text-sky-300"
                >
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-white/15 py-6 text-[.82rem] text-slate-400">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <div className="flex items-center gap-5 py-3">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
            <a href="#main-content" className="inline-flex min-h-11 items-center gap-2">
              Back to top <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
