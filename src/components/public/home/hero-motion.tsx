"use client";
import Image from "next/image";
import { Pause, Play, Rotate3d } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { openGraphics, softwareGraphics } from "./graphics";
import type { ModelName } from "./animate-knot";
import styles from "./hero.module.css";

const descriptions = {
  ribbon: "Three loops of blue glass around a shared core",
  "web-development": "Connected layers of a web application",
  "ai-solutions": "A network of connected points around a core",
  "business-automation": "Signals passing through a series of workflow steps",
};

export function HeroMotion({ name = "ribbon" }: { name?: ModelName }) {
  const target = useRef<HTMLCanvasElement>(null);
  const [optIn, setOptIn] = useState(false);
  const [requested, requestMotion] = useState(false);
  const focusModel = useRef(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [automatic, setAutomatic] = useState(false);
  const player = useRef<((play: boolean) => void) | undefined>(undefined);
  useEffect(() => {
    const canvas = target.current;
    if (!canvas) return;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)");
    let controller: AbortController | undefined;
    let visible = false;
    const sync = () => {
      const shouldRender = visible && !document.hidden;
      setAutomatic(shouldRender && !reduce.matches);
      if (shouldRender && !controller) {
        const current = new AbortController();
        controller = current;
        const context = openGraphics(current.signal);
        if (!context) return;
        const software = softwareGraphics(context);
        if (software && !requested) {
          requestAnimationFrame(() => {
            if (!current.signal.aborted) setOptIn(true);
          });
          return;
        }
        // Leave the first paint and entrance to the poster. Don't have
        // shader setup compete with the initial headline and CTA transition.
        const entrance = canvas.parentElement?.parentElement?.getAnimations() ?? [];
        Promise.allSettled(entrance.map((animation) => animation.finished))
          .then(() => (current.signal.aborted ? undefined : import("./animate-knot")))
          .then((module) =>
            module?.animateKnot(
              canvas,
              context,
              software,
              name,
              current.signal,
              setReady,
            ),
          )
          .then((play) => {
            if (current.signal.aborted) return;
            player.current = play;
          })
          .catch(() => {
            if (current.signal.aborted) return;
            current.abort();
            setFailed(true);
            setReady(false);
          });
      } else if (!shouldRender && controller) {
        controller.abort();
        controller = undefined;
        player.current = undefined;
        setReady(false);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      controller?.abort();
      player.current = undefined;
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [name, requested]);
  const playing = automatic && !paused;
  useEffect(() => {
    if (ready) {
      player.current?.(playing);
      if (focusModel.current) {
        target.current?.focus({ preventScroll: true });
        focusModel.current = false;
      }
    }
  }, [playing, ready]);
  return (
    <div className={styles.scene} data-scene={name}>
      <picture>
        <source media="(max-width: 700px)" srcSet={"/scenes/" + name + "-small.webp"} />
        <Image
          width={960}
          height={960}
          src={"/scenes/" + name + ".webp"}
          alt={ready ? "" : descriptions[name]}
          className={styles.poster}
          unoptimized
          fetchPriority={name === "ribbon" ? "high" : "auto"}
          loading={name === "ribbon" ? "eager" : "lazy"}
        />
      </picture>
      <canvas
        ref={target}
        className={styles.canvas}
        aria-hidden={!ready}
        data-ready={ready}
        tabIndex={ready ? 0 : -1}
        role="img"
        aria-label={descriptions[name] + ". Drag or use arrow keys to rotate."}
      />
      {optIn && !requested && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.start}
            onClick={() => {
              requestMotion(true);
              focusModel.current = true;
            }}
          >
            <Rotate3d size={16} aria-hidden="true" />
            Start 3D
          </button>
        </div>
      )}
      {optIn && requested && !ready && !failed && (
        <div className={styles.controls} role="status">
          Loading 3D…
        </div>
      )}
      {failed && !ready && (
        <div className={styles.controls} role="status">
          Still view
        </div>
      )}
      {ready && (
        <div className={styles.controls}>
          <Rotate3d size={17} aria-hidden="true" />
          Drag to rotate
          {automatic && (
            <button
              type="button"
              aria-label={playing ? "Pause animation" : "Play animation"}
              onClick={() => setPaused(!paused)}
            >
              {playing ? (
                <Pause size={13} fill="currentColor" />
              ) : (
                <Play size={13} fill="currentColor" />
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
