# 13 — Design System

## Purpose

Defines the visual language and token foundation already wired into [src/app/globals.css](../src/app/globals.css) and [src/app/layout.tsx](../src/app/layout.tsx).

## Charcoal and muted green

Default to charcoal `#1C211F` with muted green `#C3D5C1` text. Light mode reverses the pair. Use semantic surface, foreground, accent, field and error variables for every public route. The original company mark and project captures retain their own colors. The server reads the `dv-theme` cookie before rendering the first frame.

The header switch reads `data-theme-effect` from the root layout. The production choice is `dissolve`.

- `circle` remains available. A 900 ms soft edge travels from the center of the switch to the farthest viewport corner.
- `dissolve` uses one continuous 1000 ms opacity curve for the whole incoming viewport, including text and controls. The outgoing capture softens briefly near the midpoint so letter edges remain visible when charcoal and sage overlap. Keep both endpoints and avoid a step or brightness correction at 50%.

Both options use the same theme tokens and preference cookie. Without native view transitions, the dissolve interpolates the registered palette colors on the root with the same duration and easing. The circular option uses a tinted ripple. Reduced motion and forced colors skip the animation. Scrolling, resizing or moving to another control ends the effect without undoing the choice.

### Homepage globe

The globe rotates eastward at 1.53 degrees per second. Its 2:1 land mask in `public/scenes/earth-land.webp` uses [Natural Earth land polygons at 1:50m](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) in the [public domain](https://www.naturalearthdata.com/about/terms-of-use/). The renderer loads it locally when the globe becomes visible. The original artwork stays in place for reduced motion and devices without WebGL.

## Previous midnight experience

The branch keeps the brand palette below as the base. Semantic variables in `globals.css` define the darker canvas, indigo bands, raised surfaces, foreground and muted text, primary and secondary accents, lines, gradients and motion. Use `.paper` for contrasting task areas. The display gradient is reserved for emphasis in headings. Use `.frame` with its 82rem maximum and fluid gutters, `.band` for vertical rhythm, and `.split` for two-part sections that collapse on narrow screens. Display and heading sizes use clamp. Dialogs, menus and inputs use the same focus and corner treatment. Reduced motion disables animated entrances and autoplay.

## Brand Personality

Premium, confident, technically sophisticated, authentic, and founder-led — never a student portfolio, generic template, gaming theme, or flashy AI hype page.

## Color Palette (Configured Tokens)

| Token Name   | CSS Variable             | Hex       | Role                                      |
| ------------ | ------------------------ | --------- | ----------------------------------------- |
| Midnight     | `--color-brand-midnight` | `#0B1220` | Primary dark hero & surface               |
| Navy         | `--color-brand-navy`     | `#14233D` | Elevated dark cards/sections              |
| Primary Blue | `--color-brand-blue`     | `#2563EB` | Primary CTAs & active accents             |
| Sky Blue     | `--color-brand-sky`      | `#38BDF8` | Subtle eyebrows & dark-surface highlights |
| White        | `--color-brand-white`    | `#F8FAFC` | Light backgrounds & dark-surface text     |
| Slate        | `--color-brand-slate`    | `#94A3B8` | Secondary/muted text on dark surfaces     |

_(Balanced light sections will introduce dark slate/navy foreground ink with WCAG AA contrast.)_

## Typography

- **Headings:** `Manrope` (`--font-manrope`, weights 500–800)
- **Body:** `Inter` (`--font-inter`, weights 400–700)
- Maintain clear scale hierarchy: strong hero headline, structured section headings, comfortable `16px`+ body line height (`1.6`).

## Layout Rhythm & Restraint

- The shared public frame has a maximum width of 82rem. Compact reading pages keep the narrower Container primitive.
- Alternate dark hero/statement bands with clean light content bands.
- Restrained border radius (avoid overly pill-shaped/bubble cards everywhere).
- Subtle gradients and refined hover transitions only — **no** excessive glow, glassmorphism spam, or heavy distracting animations.

## Existing Foundation Primitives

- [src/components/ui/container.tsx](../src/components/ui/container.tsx)
- [src/components/ui/button.tsx](../src/components/ui/button.tsx)
