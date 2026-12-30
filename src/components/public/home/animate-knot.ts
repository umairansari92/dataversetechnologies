import { Scene, PerspectiveCamera, OrthographicCamera, WebGLRenderer } from "three";
import { release, ribbon } from "./knot-renderer";
import type { ServiceDivisionId } from "@/lib/site-config";

export type ModelName = "ribbon" | "world" | ServiceDivisionId;

// Resume at the same longitude when the hero scrolls back into view.
const globeTime = new WeakMap<HTMLCanvasElement, number>();

// The renderer is shared even when the edges of two sections are in view.
// The visible canvases retain the last frame while paused or offscreen.
let renderer: WebGLRenderer | undefined;
let clients = 0;
let drawing: HTMLCanvasElement | undefined;
let disposal: number | undefined;
function acquire(context: WebGL2RenderingContext) {
  window.clearTimeout(disposal);
  if (!renderer) {
    renderer = new WebGLRenderer({
      canvas: context.canvas,
      context,
      alpha: true,
      antialias: true,
    });
  }
  clients++;
  return renderer;
}
function relinquish() {
  if (--clients === 0) {
    // Reuse the same context across sections, including short gaps between them.
    disposal = window.setTimeout(() => {
      renderer?.dispose();
      renderer = undefined;
    }, 3500);
  }
}

export async function animateKnot(
  canvas: HTMLCanvasElement,
  control: HTMLButtonElement,
  gl: WebGL2RenderingContext,
  software: boolean,
  name: ModelName,
  signal: AbortSignal,
  available: (ready: boolean) => void,
) {
  const compact =
    software ||
    matchMedia("(max-width:700px)").matches ||
    navigator.hardwareConcurrency <= 4;
  const target = canvas.getContext("2d");
  if (!target || signal.aborted) return;
  const engine = acquire(gl);

  const scene = new Scene();
  // Preserve the size and proportions of the illustrated globe at all longitudes.
  const camera =
    name === "world"
      ? new OrthographicCamera(-2.66, 2.66, 2.66, -2.66, 0.1, 30)
      : new PerspectiveCamera(38, 1, 0.1, 30);
  camera.position.z = 8;
  // Wait for the GPU to finish before copying the frame. Reading directly
  // after render can stall the main thread on slower graphics processors.
  let pending: WebGLSync | null = null;
  let ready = false,
    dirty = true;
  let frame = 0,
    seconds = globeTime.get(canvas) ?? 0,
    last = 0,
    angle = 0,
    tilt = 0,
    hover = 0,
    playing = false,
    lost = false;
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (pending) {
      gl.deleteSync(pending);
      pending = null;
      drawing = undefined;
    }
  }
  function resizeCanvas() {
    const limit = software ? 640 : compact ? 600 : 1120;
    const width = Math.max(
      1,
      Math.min(
        limit,
        Math.round(
          canvas.clientWidth * Math.min(devicePixelRatio, compact ? 1.25 : 1.65),
        ),
      ),
    );
    if (width !== canvas.width || width !== canvas.height) {
      canvas.width = canvas.height = width;
      requestRender();
    }
  }
  const size = new ResizeObserver(resizeCanvas);
  signal.addEventListener(
    "abort",
    () => {
      stop();
      if (name === "world") globeTime.set(canvas, seconds);
      size.disconnect();
      release(scene);
      relinquish();
    },
    { once: true },
  );
  const sculpture =
    name === "world"
      ? await import("./network").then(({ network }) => network(compact))
      : name === "ribbon"
        ? await ribbon(compact)
        : (await import("../services/models")).createDivision(name, compact);
  if (signal.aborted) {
    release(sculpture.model);
    return;
  }
  scene.add(sculpture.model);
  engine.domElement.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      lost = true;
      ready = false;
      stop();
      available(false);
    },
    { signal },
  );
  engine.domElement.addEventListener(
    "webglcontextrestored",
    () => {
      lost = false;
      schedule();
    },
    { signal },
  );
  lost = gl.isContextLost();
  if (!lost) await engine.compileAsync(scene, camera);
  if (signal.aborted) return;

  function requestRender() {
    dirty = true;
    schedule();
  }
  function schedule() {
    if (!signal.aborted && !frame && !lost && !document.hidden)
      frame = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    frame = 0;
    if (!engine || !target || lost || document.hidden || signal.aborted) return;
    if (pending) {
      const status = gl.clientWaitSync(pending, 0, 0);
      if (status === gl.TIMEOUT_EXPIRED) {
        schedule();
        return;
      }
      gl.deleteSync(pending);
      pending = null;
      drawing = undefined;
      if (status === gl.WAIT_FAILED) {
        available(false);
        return;
      }
      // A resize can arrive while the GPU is still drawing the old frame.
      if (
        engine.domElement.width !== canvas.width ||
        engine.domElement.height !== canvas.height
      ) {
        schedule();
        return;
      }
      target.clearRect(0, 0, canvas.width, canvas.height);
      target.drawImage(engine.domElement, 0, 0);
      if (!ready) {
        ready = true;
        available(true);
      }
      if (playing || dirty) schedule();
      return;
    }
    if (drawing) {
      schedule();
      return;
    }
    if (playing && last && now - last < (software ? 50 : compact ? 40 : 30)) {
      schedule();
      return;
    }
    if (playing && last) seconds += Math.min(0.09, (now - last) / 1000);
    last = now;
    dirty = false;
    sculpture.model.rotation.set(tilt, angle + hover, 0);
    sculpture.update(seconds);
    try {
      if (
        engine.domElement.width !== canvas.width ||
        engine.domElement.height !== canvas.height
      )
        engine.setSize(canvas.width, canvas.height, false);
      engine.render(scene, camera);
      pending = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (pending) {
        drawing = canvas;
        schedule();
        return;
      }
      target.clearRect(0, 0, canvas.width, canvas.height);
      target.drawImage(engine.domElement, 0, 0);
    } catch {
      stop();
      available(false);
      return;
    }
    if (!ready) {
      ready = true;
      available(true);
    }
    if (playing || dirty) schedule();
  }

  let hasDragged = false;
  let drag: { pointer: number; left: number; top: number } | null = null;
  control.addEventListener(
    "pointerdown",
    (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      hasDragged = false;
      control.setPointerCapture(event.pointerId);
      drag = { pointer: event.pointerId, left: event.clientX, top: event.clientY };
    },
    { signal },
  );
  control.addEventListener(
    "pointermove",
    (event) => {
      if (drag && event.pointerId === drag.pointer) {
        const horizontal = event.clientX - drag.left;
        const vertical = event.clientY - drag.top;
        if (!hasDragged && Math.hypot(horizontal, vertical) < 6) return;
        hasDragged = true;
        angle += horizontal * 0.009;
        tilt += vertical * 0.008;
        drag.left = event.clientX;
        drag.top = event.clientY;
      } else if (playing && name !== "world" && event.pointerType === "mouse") {
        hover = (event.offsetX / control.clientWidth - 0.5) * 0.26;
      } else return;
      requestRender();
    },
    { signal },
  );
  control.addEventListener(
    "lostpointercapture",
    () => {
      drag = null;
    },
    { signal },
  );
  // Browsers also send a click after releasing a drag. Keep keyboard clicks intact.
  control.addEventListener(
    "click",
    (event) => {
      if (hasDragged && event.detail > 0) event.preventDefault();
    },
    { signal },
  );
  control.addEventListener(
    "keydown",
    (event) => {
      if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key))
        return;
      event.preventDefault();
      angle +=
        event.key === "ArrowRight" ? 0.18 : event.key === "ArrowLeft" ? -0.18 : 0;
      tilt += event.key === "ArrowDown" ? 0.18 : event.key === "ArrowUp" ? -0.18 : 0;
      requestRender();
    },
    { signal },
  );
  resizeCanvas();
  size.observe(canvas);
  requestRender();
  return (run: boolean) => {
    playing = run;
    if (!playing) stop();
    requestRender();
  };
}
