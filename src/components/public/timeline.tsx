"use client";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./sections.module.css";

export function Timeline({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const root = list.current;
    if (!root) return;
    const steps = Array.from(root.children);
    const preference = matchMedia("(prefers-reduced-motion:reduce)");
    let frame = 0;
    function draw() {
      frame = 0;
      const bounds = steps.map((step) => step.getBoundingClientRect());
      steps.forEach((step, index) => {
        const box = bounds[index];
        if (!(step instanceof HTMLElement) || !box) return;
        const progress = preference.matches
          ? 1
          : (innerHeight * 0.54 - box.top) / box.height;
        step.style.setProperty(
          "--fill",
          Math.min(100, Math.max(0, progress * 100)) + "%",
        );
        step.toggleAttribute("data-active", progress >= 0);
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const size = new ResizeObserver(schedule);
    size.observe(root);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        window.addEventListener("scroll", schedule, { passive: true });
        schedule();
      } else window.removeEventListener("scroll", schedule);
    });
    observer.observe(root);
    preference.addEventListener("change", schedule);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      observer.disconnect();
      preference.removeEventListener("change", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, []);
  return (
    <ol className={styles.timeline} ref={list}>
      {children}
    </ol>
  );
}
