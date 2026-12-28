import Link from "next/link";
import { BrandMark } from "@/components/layout/brand-mark";
import { ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main id="main-content" className="indigo grid min-h-screen items-center py-20">
      <div className="frame">
        <BrandMark className="mb-16" />
        <p className="lens">Error 404</p>
        <h1 className="display">Page not found.</h1>
        <p className="lead">
          The address may have changed. Try the homepage or explore our services.
        </p>
        <div className="actions">
          <Link className="action primary" href="/">
            Back home <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="action" href="/services">
            Services
          </Link>
        </div>
      </div>
    </main>
  );
}
