# 14 — UI/UX Guidelines

## Purpose

Establishes interaction, layout, and usability standards for both the public website and future private admin dashboard.

## Public Website UX Principles

- **Clarity above cleverness:** Visitors should understand what DataVerse Technologies solves within 5 seconds of landing.
- **Outcome-driven flow:** Lead with business problems, structured divisions/services, real verified work, process, and clear next steps (`Start Your Project` / `Explore Our Work`).
- **Scannable hierarchy:** Use concise paragraphs, structured grids, clean dividers, and generous whitespace.
- **Mobile-first responsiveness:** Test layouts cleanly across phone, tablet, laptop, and wide desktop breakpoints.

## Midnight review flow

The current local version leads with the three connected disciplines, a capability strip, customer problems and a service directory. The booking lab precedes the founder, industries, process, demo showcase, FAQ, call to action and brief. Native links and disclosure controls keep core navigation and reading available without WebGL. Keep the artwork free of visible toolbars and instructions. Visitors can tap or click the model to pause or resume, drag to rotate, or use Enter, Space and the arrow keys. Vertical swipes scroll the page. Software renderers wait for the visitor to activate the artwork. Reduced motion prevents autoplay and the still image remains available without WebGL. The older production layouts below are historical references.

Direct email and WhatsApp remain available. The new form discloses its server check before review and makes sending a separate user decision. Refer to the draft check in `10-api-contracts.md`.

## Homepage Section Blueprint (Target)

1. Hero (eyebrow, headline, supporting copy, primary/secondary CTA)
2. What we build / positioning statement
3. Three business divisions & six core services
4. Selected published projects (verified only)
5. Industries we serve
6. Why DataVerse
7. Our development process
8. Founder introduction (Umair — factual only)
9. Frequently asked questions
10. Strong conversion CTA & structured footer

## Cinematic homepage

The cinematic option keeps the approved headline fixed and animates the division label above it. The canvas supports dragging and arrow keys. Motion can be paused and starts off for visitors who request reduced motion. A local poster appears before rendering, and a short silent video loads only for browsers without usable WebGL when motion is enabled.

Interactive examples appear directly after the hero. The resume uses sample content and the farm visit is a simulation. Neither is a published client case study. The services panel links to all six existing service pages. The industry examples, process, founder, FAQ and contact sections explain the next steps.

The project brief stays in the open dialog. Only the visitor can open an external draft and send it. There is no form submission, booking, database write, or inquiry API. Contact details remain provisional under PEN-005. The owner approved this homepage for production on 2026-12-28.

## Services overview

The homepage Services link opens `/services`. Keep the division anchors stable for existing footer links. Use a dark introduction above a light directory with six descriptive links. Each division highlights its own layer of the illustration on keyboard focus or hover. Reduced motion keeps the layers in place.

Use the same sample studio tour across the three examples. A visitor can choose a time, try a preset question and see how a reminder would be scheduled. Show that these are simulations. Keep service descriptions and links available without JavaScript.

## Admin Dashboard UX Principles

- Clean, calm, high-density-where-appropriate workspace focused on productivity.
- Clear status badges (`Draft`, `Published`, `Archived`; CRM: `New`, `Contacted`, `Discovery`, `Proposal Sent`, `Won`, `Lost`).
- Confirmation dialogs for destructive or public-visibility actions.
- Explicit empty, loading, success, and inline error states on every form and table.
- Preserve unsaved edits warning on long case-study/blog forms.

## Avoid

- Full-screen spinning loaders (like the legacy `#custom-loader`).
- Typing-text gimmicks in the main hero headline.
- Auto-playing heavy videos or popups blocking first content.
- Fake metrics, fake badges, or placeholder lorem ipsum.
