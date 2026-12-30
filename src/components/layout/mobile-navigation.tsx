"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, ChevronDown } from "lucide-react";
import Link from "next/link";
import { primaryNavigationLinks } from "@/lib/site-config";
import { PreviewDialog } from "@/components/public/home/preview-dialog";
import { navigationChoices, demosLink } from "./navigation-links";
import styles from "./navigation.module.css";

export function MobileNavigation({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [expanded, expand] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    expand("");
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
              demosLink,
              { href: "/process", label: "Our Process" },
            ].map(({ href, label }) => {
              const choices = navigationChoices(href, true);
              const shown = expanded === href;
              return (
                <div key={href} className={styles.mobileRow}>
                  <Link
                    href={href}
                    aria-current={path === href ? "page" : undefined}
                    onClick={close}
                  >
                    {label}
                    {!choices && <ArrowUpRight size={17} />}
                  </Link>
                  {choices && (
                    <>
                      <button
                        type="button"
                        aria-expanded={shown}
                        aria-controls={label + "-mobile"}
                        aria-label={label + " menu"}
                        onClick={() => expand(shown ? "" : href)}
                      >
                        <ChevronDown size={17} />
                      </button>
                      <div id={label + "-mobile"} hidden={!shown}>
                        {choices.map((choice) => (
                          <Link href={choice.href} key={choice.href} onClick={close}>
                            {choice.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </nav>
        </PreviewDialog>
      )}
    </div>
  );
}
