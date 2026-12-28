"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Orbit, Pause, Play, Rotate3d } from "lucide-react";
import { serviceDivisions } from "@/lib/site-config";
import type { animateKnot } from "./animate-knot";
import styles from "./hero.module.css";

const names = serviceDivisions.map((division) => division.title);
function DivisionLabel({ isPlaying }: { isPlaying: boolean }) {
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const target = label.current;
    if (!target || !isPlaying) return;
    let position = 0,
      letters = names[0]?.length ?? 0;
    let isErasing = true;
    target.textContent = names[0] ?? "";
    let timer = window.setTimeout(typeNextLetter, 3650);
    function typeNextLetter() {
      const name = names[position];
      if (!target || !name) return;
      letters += isErasing ? -1 : 1;
      target.textContent = name.slice(0, letters);
      let delay = isErasing ? 35 : 60;
      if (!letters) {
        position = (position + 1) % names.length;
        isErasing = false;
        delay = 140;
      } else if (letters === name.length) {
        isErasing = true;
        delay = 3650;
      }
      timer = window.setTimeout(typeNextLetter, delay);
    }
    return () => {
      clearTimeout(timer);
      target.textContent = names[position] ?? "";
    };
  }, [isPlaying]);
  return (
    <p
      className="mb-5 flex h-6 items-center gap-2.5 text-sm font-medium text-sky-300 sm:mb-6 sm:text-base"
      aria-hidden="true"
    >
      <Orbit size={20} />
      <span ref={label}>{names[0]}</span>
      {isPlaying && <span className={styles.caret} />}
    </p>
  );
}
export function HeroMotion({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    film = useRef<HTMLVideoElement>(null);
  const animation = useRef<ReturnType<typeof animateKnot> | null>(null);
  const [isPlaying, setPlaying] = useState(false);
  const [hasControls, setControls] = useState(false);
  useEffect(() => {
    const surface = canvas.current,
      fallback = film.current;
    if (!surface || !fallback) return;
    let hasUnmounted = false;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPlaying(!preference.matches);
    import("./animate-knot")
      .then(({ animateKnot }) => {
        if (hasUnmounted) return;
        animation.current = animateKnot(surface, fallback, () => setPlaying(false));
        preference.addEventListener("change", syncPreference);
        setControls(true);
        syncPreference();
      })
      .catch(() => {
        if (!hasUnmounted) setControls(false);
      });
    return () => {
      hasUnmounted = true;
      preference.removeEventListener("change", syncPreference);
      animation.current?.dispose();
      animation.current = null;
    };
  }, []);
  useEffect(() => {
    animation.current?.play(isPlaying);
  }, [isPlaying]);
  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <DivisionLabel isPlaying={isPlaying} />
        {children}
      </div>
      <div className={styles.visual}>
        <div className={styles.scene}>
          <Image
            src="/home/knot.webp"
            width={1056}
            height={1056}
            alt=""
            preload
            unoptimized
            className={styles.poster}
          />
          <video
            ref={film}
            className={styles.video}
            aria-hidden="true"
            loop
            playsInline
            muted
            preload="none"
          />
          <canvas
            ref={canvas}
            className={styles.canvas}
            role="img"
            aria-label="Chrome knot. Drag or use arrow keys to rotate."
            tabIndex={hasControls ? 0 : -1}
          />
        </div>
        {hasControls && (
          <div className={styles.controls}>
            <Rotate3d size={19} aria-hidden="true" />
            Drag to rotate
            <button
              type="button"
              aria-label={isPlaying ? "Pause animations" : "Play animations"}
              onClick={() => setPlaying((previous) => !previous)}
              className="bg-brand-midnight/80 focus-visible:outline-brand-sky ml-2 grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {isPlaying ? (
                <Pause size={15} fill="currentColor" />
              ) : (
                <Play size={15} fill="currentColor" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
