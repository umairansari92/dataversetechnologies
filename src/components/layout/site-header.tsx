"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { primaryNavigationLinks, serviceDivisions } from "@/lib/site-config";
import { ProjectBrief } from "@/components/public/home/project-brief";
import { BrandMark } from "./brand-mark";
import { MobileNavigation } from "./mobile-navigation";
import styles from "./navigation.module.css";

function DesktopNavigation({ path }: { path: string }) {
  const [expanded, toggle] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!expanded) return;
    function close(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target))
        toggle(false);
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [expanded]);
  return (
    <nav className={styles.desktop} aria-label="Main navigation">
      {primaryNavigationLinks.map(({ href, label }) => {
        const link = (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            onClick={() => toggle(false)}
          >
            {label}
          </Link>
        );
        if (href !== "/services") return link;
        return (
          <div
            key={href}
            ref={menu}
            className={styles.group}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) toggle(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && expanded) {
                toggle(false);
                trigger.current?.focus();
              }
            }}
          >
            {link}
            <button
              ref={trigger}
              type="button"
              aria-label="Service divisions"
              aria-expanded={expanded}
              aria-controls="divisions"
              onClick={() => toggle(!expanded)}
            >
              <ChevronDown size={15} />
            </button>
            <div id="divisions" hidden={!expanded} className={styles.panel}>
              {serviceDivisions.map((division) => (
                <Link
                  key={division.id}
                  href={"/services#division-" + division.id}
                  onClick={() => toggle(false)}
                >
                  <span>{division.number}</span>
                  {division.title}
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
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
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
        <div className="flex items-center gap-2">
          <ProjectBrief placement="navigation" />
          <MobileNavigation key={path} path={path} />
        </div>
      </div>
    </header>
  );
}
