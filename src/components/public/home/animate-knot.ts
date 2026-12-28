import { createRenderer } from "./knot-renderer";

export function animateKnot(
  canvas: HTMLCanvasElement,
  film: HTMLVideoElement,
  playbackBlocked: () => void,
) {
  const events = new AbortController();
  const options = { signal: events.signal };
  let renderer = createRenderer(canvas);
  let isPlaying = false,
    isVisible = false;
  let frameId = 0,
    previousTime = 0,
    phase = 0;
  let rotationX = 0,
    rotationY = 0,
    velocityX = 0,
    velocityY = 0;
  let pointer: { id: number; x: number; y: number } | null = null;
  const canAnimate = () => isPlaying && isVisible && !document.hidden && !pointer;

  function draw(now: number) {
    frameId = 0;
    if (!renderer || !isVisible || document.hidden) return;
    const elapsedSeconds = Math.min(0.045, (now - previousTime) / 1000);
    previousTime = now;
    if (canAnimate()) {
      phase = (phase + elapsedSeconds * 0.33) % (Math.PI * 2);
      rotationX += velocityX * elapsedSeconds;
      rotationY += velocityY * elapsedSeconds;
      velocityX *= Math.exp(-5 * elapsedSeconds);
      velocityY *= Math.exp(-5 * elapsedSeconds);
      frameId = requestAnimationFrame(draw);
    }
    renderer.draw(phase, rotationX, rotationY);
    if (!canvas.hasAttribute("data-rendered")) canvas.setAttribute("data-rendered", "");
  }
  function syncPlayback() {
    if (renderer) {
      if (!frameId && isVisible && !document.hidden)
        frameId = requestAnimationFrame(draw);
      return;
    }
    if (!canAnimate()) {
      film.pause();
      return;
    }
    if (!film.hasAttribute("src")) film.src = "/home/knot.mp4";
    film.playbackRate = 0.8;
    film.play().catch((error: unknown) => {
      if (
        !events.signal.aborted &&
        !(error instanceof DOMException && error.name === "AbortError")
      )
        playbackBlocked();
    });
  }
  function rotate(horizontal: number, vertical: number) {
    rotationX += horizontal;
    rotationY += vertical;
    if (!renderer) {
      const turns = (rotationX + rotationY) / (2 * Math.PI);
      if (Number.isFinite(film.duration) && film.duration > 0)
        film.currentTime = (((turns % 1) + 1) % 1) * film.duration;
      canvas.parentElement?.style.setProperty(
        "--spin",
        String((rotationX + rotationY) * 0.5) + "rad",
      );
    }
    syncPlayback();
  }
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (pointer || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      velocityX = velocityY = 0;
      syncPlayback();
    },
    options,
  );
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const scale = 5 / canvas.clientWidth;
      const horizontal = (event.clientX - pointer.x) * scale,
        vertical = (event.clientY - pointer.y) * scale;
      velocityX = Math.max(-3, Math.min(3, horizontal * 24));
      velocityY = Math.max(-3, Math.min(3, vertical * 24));
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      rotate(horizontal, vertical);
    },
    options,
  );
  canvas.addEventListener(
    "lostpointercapture",
    () => {
      pointer = null;
      syncPlayback();
    },
    options,
  );
  canvas.addEventListener(
    "keydown",
    (event) => {
      const steps: Record<string, [number, number]> = {
        ArrowLeft: [-0.25, 0],
        ArrowRight: [0.25, 0],
        ArrowDown: [0, 0.25],
        ArrowUp: [0, -0.25],
      };
      const step = steps[event.key];
      if (step) {
        event.preventDefault();
        rotate(...step);
      }
    },
    options,
  );
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      renderer?.dispose();
      renderer = null;
      canvas.removeAttribute("data-rendered");
      syncPlayback();
    },
    options,
  );
  film.addEventListener(
    "loadeddata",
    () => film.setAttribute("data-rendered", ""),
    options,
  );
  film.addEventListener("error", playbackBlocked, options);
  document.addEventListener("visibilitychange", syncPlayback, options);
  const viewport = new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? false;
    syncPlayback();
  });
  const bounds = new ResizeObserver(() => {
    renderer?.resize();
    syncPlayback();
  });
  renderer?.resize();
  viewport.observe(canvas);
  bounds.observe(canvas);
  return {
    play(shouldPlay: boolean) {
      isPlaying = shouldPlay;
      syncPlayback();
    },
    dispose() {
      events.abort();
      viewport.disconnect();
      bounds.disconnect();
      cancelAnimationFrame(frameId);
      film.pause();
      renderer?.dispose();
    },
  };
}
