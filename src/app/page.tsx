import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

/**
 * Temporary foundation check screen.
 * The full public homepage will be implemented after foundation review and approval.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center py-20">
      <Container>
        <div className="max-w-3xl space-y-6">
          <p className="text-brand-sky text-xs font-semibold tracking-[0.2em] uppercase">
            Foundation Ready
          </p>
          <h1 className="font-display text-brand-white text-4xl font-bold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="text-brand-slate text-lg leading-relaxed">
            {siteConfig.tagline} — {siteConfig.positioning}
          </p>
          <div className="bg-brand-navy/60 rounded-lg border border-white/10 p-6">
            <p className="text-brand-white text-sm font-medium">
              Next.js App Router, strict TypeScript, Tailwind CSS v4, ESLint, and brand
              design tokens are initialized.
            </p>
            <p className="text-brand-slate mt-2 text-sm">
              Public pages, dynamic portfolio CMS, and the private admin dashboard are
              intentionally deferred until architecture review and approval.
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}
