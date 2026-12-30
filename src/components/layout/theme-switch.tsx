"use client";

import { Moon, Sun } from "lucide-react";
import styles from "./navigation.module.css";
import { toggleTheme } from "./theme-transition";

export function ThemeSwitch() {
  return (
    <button
      type="button"
      className={styles.switcher}
      onClick={(event) => toggleTheme(event.currentTarget)}
    >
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
