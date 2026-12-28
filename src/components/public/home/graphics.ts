// Share one capability check and one context between visible scenes.
// No graphics adapter details are logged, saved or transmitted.
let graphics: WebGL2RenderingContext | undefined;
let viewers = 0;
let idle: number | undefined;

export function openGraphics(signal: AbortSignal) {
  window.clearTimeout(idle);
  if (!graphics) {
    const surface = document.createElement("canvas");
    try {
      const context = surface.getContext("webgl2", {
        preserveDrawingBuffer: true,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      if (!context) return;
      graphics = context;
    } catch {
      return;
    }
  }
  viewers++;
  signal.addEventListener(
    "abort",
    () => {
      if (--viewers === 0)
        idle = window.setTimeout(() => {
          graphics?.getExtension("WEBGL_lose_context")?.loseContext();
          graphics = undefined;
        }, 4000);
    },
    { once: true },
  );
  return graphics;
}
export function softwareGraphics(context: WebGL2RenderingContext) {
  const details = context.getExtension("WEBGL_debug_renderer_info");
  return (
    !!details &&
    /swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render/i.test(
      context.getParameter(details.UNMASKED_RENDERER_WEBGL),
    )
  );
}
