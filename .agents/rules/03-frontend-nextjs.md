---
trigger: glob
globs: "src/**/*.{tsx,ts,css}"
description: Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4 conventions.
---

# 03 — Frontend & Next.js Rules

- Check `node_modules/next/dist/docs/` before using unfamiliar or newly changed Next.js 16 APIs (including `proxy.ts` replacing legacy `middleware.ts` where applicable).
- Use Server Components by default; add `"use client"` only for interactivity, browser APIs, or client state.
- Keep route pages thin — extract reusable sections and interactive components into `src/components/`.
- Client-side validation is for UX feedback only and must stay aligned with backend Zod schemas; it is **never** a security boundary.
- Never trust client-side role flags, hidden fields, browser storage, or URL params for access control.
- Use `next/font/google` (`Manrope` and `Inter`) already configured in `src/app/layout.tsx`; do not load fonts via external `<link>` tags or duplicate CDNs.
- Use `next/image` with explicit dimensions or `fill` + `sizes` and meaningful `alt` text for all content images.
- Use Tailwind CSS v4 tokens defined in `src/app/globals.css` (`@theme inline`) and the `cn()` helper in `src/lib/utils.ts`.
- Provide proper loading (`loading.tsx`), error (`error.tsx`), and empty states for dynamic routes and forms without leaking internal stack traces.
- Use the Next.js Metadata API (`metadata` / `generateMetadata`) on every public page. Never index `/admin/**`.
- Keep client bundles small — do not import server-only modules, database clients, or secrets into Client Components.
