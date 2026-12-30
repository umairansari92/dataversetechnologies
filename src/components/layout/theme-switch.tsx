"use client";

import { Moon, Sun } from "lucide-react";
import styles from "./navigation.module.css";

function toggleTheme() {
  const root = document.documentElement;
  const preference = root.dataset.theme === "sage" ? "charcoal" : "sage";
  root.dataset.theme = preference;
  // This cookie contains a display preference only. Server rendering reads it on the next visit.
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    "dv-theme=" + preference + "; Path=/; SameSite=Lax; Max-Age=31536000" + secure;
}

export function ThemeSwitch() {
  return (
    <button type="button" className={styles.switcher} onClick={toggleTheme}>
      <span className={styles.day} title="Switch to muted green">
        <Sun size={19} aria-hidden="true" />
        <span className="sr-only">Switch to muted green</span>
      </span>
      <span className={styles.night} title="Switch to charcoal">
        <Moon size={19} aria-hidden="true" />
        <span className="sr-only">Switch to charcoal</span>
      </span>
    </button>
  );
}
