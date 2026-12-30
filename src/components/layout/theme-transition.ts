type Theme = "charcoal" | "sage";

export function revealGeometry(
  bounds: Pick<DOMRect, "left" | "top" | "width" | "height">,
  viewportWidth: number,
  viewportHeight: number,
) {
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const radius = Math.ceil(
    Math.hypot(
      Math.max(centerX, viewportWidth - centerX),
      Math.max(centerY, viewportHeight - centerY),
    ),
  );
  return { centerX, centerY, radius };
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  // The root layout reads the same preference before rendering the next page.
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    "dv-theme=" + theme + "; Path=/; SameSite=Lax; Max-Age=31536000" + secure;
}

export function toggleTheme(button: HTMLButtonElement) {
  const root = document.documentElement;
  if (root.dataset.themeReveal) return;
  const theme = root.dataset.theme === "sage" ? "charcoal" : "sage";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (
    reduced.matches ||
    document.hidden ||
    matchMedia("(forced-colors: active)").matches
  ) {
    applyTheme(theme);
    return;
  }

  const circular = root.dataset.themeEffect !== "dissolve";
  if (circular) {
    const { centerX, centerY, radius } = revealGeometry(
      button.getBoundingClientRect(),
      window.innerWidth,
      window.innerHeight,
    );
    root.style.setProperty("--reveal-x", centerX + "px");
    root.style.setProperty("--reveal-y", centerY + "px");
    root.style.setProperty("--reveal-radius", radius + "px");
  }

  const listeners = new AbortController();
  const { signal } = listeners;
  let transition: ViewTransition | undefined;
  function finish() {
    if (signal.aborted) return;
    listeners.abort();
    delete root.dataset.themeReveal;
    root.style.removeProperty("--reveal-x");
    root.style.removeProperty("--reveal-y");
    root.style.removeProperty("--reveal-radius");
  }
  function interrupt() {
    if (transition) transition.skipTransition();
    else finish();
  }

  // Never let a frozen snapshot cover an interaction or follow a moving page.
  const { scrollX, scrollY } = window;
  window.addEventListener(
    "scroll",
    () => {
      // Focusing a sticky button can emit scroll without moving the viewport.
      if (window.scrollX !== scrollX || window.scrollY !== scrollY) interrupt();
    },
    { passive: true, signal },
  );
  window.addEventListener("resize", interrupt, { signal });
  window.addEventListener("pagehide", interrupt, { signal });
  document.addEventListener("visibilitychange", interrupt, { signal });
  reduced.addEventListener("change", interrupt, { signal });
  function onInput(event: Event) {
    if (event.target instanceof Node && !button.contains(event.target)) interrupt();
  }
  document.addEventListener("pointerdown", onInput, { capture: true, signal });
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Enter" || event.key === " ") onInput(event);
      else interrupt();
    },
    { capture: true, signal },
  );

  if (
    typeof document.startViewTransition === "function" &&
    (!circular ||
      (typeof CSS.registerProperty === "function" &&
        CSS.supports("mask-image", "radial-gradient(black, transparent)")))
  ) {
    root.dataset.themeReveal = circular ? "native" : "dissolve";
    try {
      transition = document.startViewTransition(() => applyTheme(theme));
      // Browsers can skip a capture during a resize or a navigation.
      void Promise.allSettled([transition.ready, transition.finished]).then(finish);
      return;
    } catch {
      // Some embedded browsers expose the API but cannot start a capture.
    }
  }

  root.dataset.themeReveal = circular ? "fallback" : "fade";
  const animationName = circular ? "theme-ripple" : "theme-veil";
  applyTheme(theme);
  root.addEventListener(
    "animationend",
    (event) => {
      if (event.target === root && event.animationName === animationName) finish();
    },
    { signal },
  );
  const timeout = window.setTimeout(finish, 1100);
  signal.addEventListener("abort", () => window.clearTimeout(timeout), { once: true });
}
