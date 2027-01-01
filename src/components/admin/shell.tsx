"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import {
  PanelLeft,
  LayoutDashboard,
  Folder,
  Inbox,
  Activity,
  Settings,
  ShieldCheck,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";
import { ThemeSwitch } from "@/components/layout/theme-switch";
import { change } from "./actions";

const links = [
  ["Overview", "", LayoutDashboard],
  ["Projects", "/projects", Folder],
  ["Inquiries", "/inquiries", Inbox],
  ["Activity logs", "/activity", Activity],
  ["Settings", "/settings", Settings],
  ["Account & security", "/security", ShieldCheck],
] as const;
export function Shell({ children }: { children: React.ReactNode }) {
  const [compact, setCompact] = useState(false);
  const [failed, setFailed] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  async function logout() {
    try {
      await change("session/logout", {});
      location.replace("/admin/login");
    } catch {
      setFailed(true);
    }
  }
  const navigation = (
    <>
      <BrandMark />
      <nav aria-label="Workspace">
        {links.map(([title, suffix, Icon]) => {
          const href = "/admin" + suffix;
          const active =
            pathname === href || (!!suffix && pathname.startsWith(href + "/"));
          return (
            <Link
              title={title}
              key={href}
              aria-current={active ? "page" : undefined}
              href={href}
              onClick={() => drawer.current?.close()}
            >
              <Icon />
              <span>{title}</span>
            </Link>
          );
        })}
      </nav>
      <button className="quiet exit" onClick={logout} title="Sign out">
        <LogOut />
        <span>Sign out</span>
      </button>
      {failed && <p role="alert">Sign out failed. Retry.</p>}
    </>
  );
  return (
    <div className={compact ? "desk compact" : "desk"}>
      <aside>{navigation}</aside>
      <dialog ref={drawer} aria-label="Workspace navigation" className="drawer">
        <button
          aria-label="Close navigation"
          className="quiet"
          onClick={() => drawer.current?.close()}
        >
          <X />
        </button>
        {navigation}
      </dialog>
      <div className="inner">
        <header>
          <button
            className="quiet wide"
            aria-label="Toggle sidebar"
            aria-expanded={!compact}
            onClick={() => setCompact(!compact)}
          >
            <PanelLeft />
          </button>
          <button
            className="quiet narrow"
            aria-label="Open navigation"
            onClick={() => drawer.current?.showModal()}
          >
            <Menu />
          </button>
          <span>Workspace</span>
          <div className="spacer" />
          <Link href="/" className="visit">
            View site
          </Link>
          <ThemeSwitch />
        </header>
        <main id="main-content" key={pathname}>
          {children}
        </main>
      </div>
    </div>
  );
}
