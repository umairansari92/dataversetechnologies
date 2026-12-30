"use client";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { openGraphics, softwareGraphics } from "./graphics";
import type { ModelName } from "./animate-knot";
import styles from "./hero.module.css";

const descriptions = {
  world: "A globe connecting a laptop, code and business reports",
  ribbon: "Three loops of blue glass around a shared core",
  "web-development": "Connected layers of a web application",
  "ai-solutions": "A network of connected points around a core",
  "business-automation": "Signals passing through a series of workflow steps",
};

export function HeroMotion({ name = "ribbon" }: { name?: ModelName }) {
  const descriptionId = useId();
  const poster = useRef<HTMLImageElement>(null);
  const target = useRef<HTMLCanvasElement>(null);
  const interaction = useRef<HTMLButtonElement>(null);
  const [optIn, setOptIn] = useState(false);
  const [requested, requestMotion] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState<boolean>();
  const player = useRef<((play: boolean) => void) | undefined>(undefined);
  useEffect(() => {
    const canvas = target.current;
    const control = interaction.current;
    const image = poster.current;
    if (!canvas || !control || !image) return;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)");
    let controller: AbortController | undefined;
    let visible = false;
    const followPreference = () => {
      setPlaying(!reduce.matches);
      sync();
    };
    const sync = () => {
      const shouldRender = visible && !document.hidden;
      if (shouldRender && reduce.matches && !requested) {
        controller?.abort();
        controller = undefined;
        player.current = undefined;
        setReady(false);
        setLoading(false);
        setOptIn(false);
        return;
      }
      if (shouldRender && !controller) {
        setPlaying((current) => current ?? !reduce.matches);
        const current = new AbortController();
        controller = current;
        const context = openGraphics(current.signal);
        if (!context) {
          setLoading(false);
          setOptIn(false);
          return;
        }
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
              image,
              control,
              context,
              software,
              name,
              current.signal,
              (available) => {
                setReady(available);
                setLoading(false);
              },
            ),
          )
          .then((play) => {
            if (current.signal.aborted) return;
            player.current = play;
            if (!play) setLoading(false);
          })
          .catch(() => {
            if (current.signal.aborted) return;
            current.abort();
            setLoading(false);
            setReady(false);
          });
      } else if (!shouldRender && controller) {
        controller.abort();
        controller = undefined;
        player.current = undefined;
        setLoading(false);
        setReady(false);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    reduce.addEventListener("change", followPreference);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      controller?.abort();
      player.current = undefined;
      reduce.removeEventListener("change", followPreference);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [name, requested]);
  useEffect(() => {
    if (ready) player.current?.(playing === true);
  }, [playing, ready]);

  const canStart = optIn && !requested;
  const playbackLabel = playing ? "Pause animation" : "Play animation";
  const action = ready ? playbackLabel : loading ? "Loading 3D" : "Start 3D";

  return (
    <div className={styles.scene} data-scene={name}>
      <picture>
        <source media="(max-width: 700px)" srcSet={"/scenes/" + name + "-small.webp"} />
        <Image
          ref={poster}
          width={name === "world" ? 1536 : 960}
          height={name === "world" ? 1024 : 960}
          src={"/scenes/" + name + ".webp"}
          alt={ready && name !== "world" ? "" : descriptions[name]}
          className={styles.poster}
          unoptimized
          fetchPriority={name === "ribbon" || name === "world" ? "high" : "auto"}
          loading={name === "ribbon" || name === "world" ? "eager" : "lazy"}
        />
      </picture>
      {name === "world" && (
        <Image
          width={84}
          height={58}
          src="/home/dataverse.svg"
          alt=""
          unoptimized
          className={styles.lid}
        />
      )}
      <canvas
        ref={target}
        className={styles.canvas}
        aria-hidden="true"
        data-ready={ready}
      />
      <button
        ref={interaction}
        className={styles.interaction}
        type="button"
        hidden={!ready && !canStart && !loading}
        aria-label={action}
        aria-describedby={ready ? descriptionId : undefined}
        aria-busy={loading}
        aria-disabled={loading}
        onClick={(event) => {
          if (event.defaultPrevented || loading) return;
          if (canStart) {
            setLoading(true);
            requestMotion(true);
          } else if (ready) setPlaying(!playing);
        }}
      />
      {ready && (
        <span id={descriptionId} hidden>
          {descriptions[name]}. Use the arrow keys to rotate.
        </span>
      )}
    </div>
  );
}
