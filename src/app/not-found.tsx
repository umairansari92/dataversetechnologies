import Link from "next/link";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="bg-brand-midnight flex min-h-screen items-center py-24"
    >
      <Container>
        <div className="max-w-xl space-y-6">
          <p className="text-brand-sky text-xs font-semibold tracking-[0.2em] uppercase">
            Error 404
          </p>
          <h1 className="font-display text-brand-white text-4xl font-bold tracking-tight sm:text-5xl">
            Page Not Found
          </h1>
          <p className="text-brand-slate text-base leading-relaxed sm:text-lg">
            The page you requested does not exist or may have been moved. Return to the
            homepage to explore DataVerse Technologies.
          </p>
          <div>
            <Link
              href="/"
              className={getButtonClassName({ variant: "primary", size: "md" })}
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
