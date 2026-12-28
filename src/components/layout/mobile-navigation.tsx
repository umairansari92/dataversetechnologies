"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { primaryNavigationLinks } from "@/lib/site-config";
import { PreviewDialog } from "@/components/public/home/preview-dialog";
import styles from "./navigation.module.css";

export function MobileNavigation({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }
  return (
    <div className={styles.mobile}>
      <button
        type="button"
        ref={trigger}
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu />
      </button>
      {open && (
        <PreviewDialog title="Menu" onDismiss={close}>
          <nav aria-label="Mobile navigation">
            {[
              ...primaryNavigationLinks,
              { href: "/industries", label: "Industries" },
              { href: "/portfolio", label: "Portfolio" },
              { href: "/insights", label: "Insights" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
                onClick={close}
              >
                {label}
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </nav>
        </PreviewDialog>
      )}
    </div>
  );
}
