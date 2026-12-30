"use client";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { primaryNavigationLinks } from "@/lib/site-config";
import { navigationChoices } from "./navigation-links";
import { ProjectBrief } from "@/components/public/home/project-brief";
import { ThemeSwitch } from "./theme-switch";
import { BrandMark } from "./brand-mark";
import { MobileNavigation } from "./mobile-navigation";
import styles from "./navigation.module.css";

function DesktopNavigation({ path }: { path: string }) {
  const [open, setOpen] = useState("");
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target))
        setOpen("");
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <nav ref={menu} className={styles.desktop} aria-label="Main navigation">
      {primaryNavigationLinks.map(({ href, label }) => {
        const choices = navigationChoices(href);
        const current =
          path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined;
        const mainLink = (
          <Link
            key={href}
            href={href}
            aria-current={current}
            onClick={() => setOpen("")}
          >
            {label}
          </Link>
        );
        if (!choices) return mainLink;
        const expanded = open === href;
        return (
          <div
            key={href}
            className={styles.group}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpen("");
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && expanded) {
                setOpen("");
                event.currentTarget.querySelector("button")?.focus();
              }
            }}
          >
            {mainLink}
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={label + "-choices"}
              aria-label={label + " menu"}
              onClick={() => setOpen(expanded ? "" : href)}
            >
              <ChevronDown size={15} />
            </button>
            <div id={label + "-choices"} hidden={!expanded} className={styles.panel}>
              {choices.map((choice) => (
                <Link
                  key={choice.href}
                  href={choice.href}
                  aria-current={path === choice.href ? "page" : undefined}
                  onClick={() => setOpen("")}
                >
                  {choice.label}
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
export function SiteHeader() {
  const path = usePathname(),
    header = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () =>
      header.current?.toggleAttribute("data-raised", window.scrollY > 15);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header ref={header} className={styles.header}>
      <div className={"frame " + styles.bar}>
        <BrandMark />
        <DesktopNavigation key={path} path={path} />
        <div className={styles.controls}>
          <ThemeSwitch />
          <noscript>
            <Link href="/contact" className="action bright">
              Contact
            </Link>
          </noscript>
          <ProjectBrief placement="navigation" />
          <MobileNavigation key={path} path={path} />
        </div>
      </div>
    </header>
  );
}
