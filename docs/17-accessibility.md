# 17 — Accessibility

## Purpose

Sets accessibility targets so the website and admin platform are usable by everyone across devices and assistive technologies.

## Target Standard

**WCAG 2.2 Level AA** across all public pages and core admin workflows (reviewed `2026-12-27`, [w3.org/TR/WCAG22](https://www.w3.org/TR/WCAG22/)). Backwards-compatible with WCAG 2.0/2.1 AA; note that `4.1.1 Parsing` is obsolete/removed in 2.2.

## Required Practices

- **Color contrast:** Minimum `4.5:1` for normal text and `3:1` for large text/UI components on both dark (`#0B1220`/`#14233D`) and light (`#F8FAFC`) sections.
- **Keyboard & Focus (WCAG 2.2):** All interactive controls, menus, filters, modals, and forms operable via keyboard with logical tab order, **focus not obscured**, and clear visible `focus-visible` appearance.
- **Pointer targets & redundant entry (WCAG 2.2):** Adequate interactive target sizes and avoid asking users to re-enter already provided info in multi-step forms.
- **Accessible authentication (WCAG 2.2):** Support password managers/paste on login forms; avoid cognitive-function puzzles where possible.
- **Semantic HTML:** Proper landmarks (`header`, `nav`, `main`, `footer`), single `<h1>` per page, sequential headings, `<button>` for actions and `<a>` for navigation.
- **Forms:** Every input paired with a visible `<label>`, clear error messaging (`aria-invalid` / `aria-describedby`), and accessible status announcements.
- **Images & Icons:** Descriptive `alt` text on meaningful images; `aria-hidden="true"` on decorative icons.
- **Motion:** Respect `prefers-reduced-motion` when animations are added.
- **Skip link:** Provide a "Skip to main content" link in the public layout header (Phase 4).
