# 14 — UI/UX Guidelines

## Purpose

Establishes interaction, layout, and usability standards for both the public website and future private admin dashboard.

## Public Website UX Principles

- **Clarity above cleverness:** Visitors should understand what DataVerse Technologies solves within 5 seconds of landing.
- **Outcome-driven flow:** Lead with business problems, structured divisions/services, real verified work, process, and clear next steps (`Start Your Project` / `Explore Our Work`).
- **Scannable hierarchy:** Use concise paragraphs, structured grids, clean dividers, and generous whitespace.
- **Mobile-first responsiveness:** Test layouts cleanly across phone, tablet, laptop, and wide desktop breakpoints.

## Public homepage

The header sun and moon button names the destination theme. Preserve the selected palette when navigating, opening dialogs, submitting a draft or refreshing.

The page introduces the founder-led business, evidence, services and six customer problems before showing up to four projects. All projects have their own routes. Founder involvement, seven milestones, six industries, guides and contact follow. Omit unverified testimonials. The booking example stays on the portfolio page. The software demonstrations have their own route.

Use native disclosures for business problems, keyboard-accessible service and industry menus, visible focus and still posters for reduced motion. The model itself toggles playback. Keep scrolling and navigation usable without WebGL.

Direct email and WhatsApp remain available. The new form discloses its server check before review and makes sending a separate user decision. Refer to the draft check in `10-api-contracts.md`.

## Previous homepage blueprint (historical)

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

## Previous cinematic homepage (historical)

The cinematic option keeps the approved headline fixed and animates the division label above it. The canvas supports dragging and arrow keys. Motion can be paused and starts off for visitors who request reduced motion. A local poster appears before rendering, and a short silent video loads only for browsers without usable WebGL when motion is enabled.

Interactive examples appear directly after the hero. The resume uses sample content and the farm visit is a simulation. Neither is a published client case study. The services panel links to all six existing service pages. The industry examples, process, founder, FAQ and contact sections explain the next steps.

The project brief stays in the open dialog. Only the visitor can open an external draft and send it. There is no form submission, booking, database write, or inquiry API. Contact details remain provisional under PEN-005. The owner approved this homepage for production on 2026-12-28.

## Interactive Demos

The Demos navigation link and the Services call to action open `/interactive-demos`. Keep the service directory focused on the three divisions. Home and Portfolio retain the original embedded studio examples.

Name the four software demos by service. Make the sales dashboard respond to period changes and show daily figures. Demonstrate inquiry routing with sample messages and chat with preset questions. Show how subscription costs change with plans, billing periods and seat counts. Describe the business use and label sample data, simulated AI and example pricing.

The invitation below each example opens the existing project brief. Preselect Web Development for web applications and SaaS, AI Solutions for chatbots, and Business Automation for inquiry routing. Visitors may change the selection. Keep a direct contact link available without JavaScript. The visitor reviews the draft and decides whether to send it.

## Services overview

The homepage Services link opens `/services`. Keep the division anchors stable for existing footer links. Use a dark introduction above a light directory with six descriptive links. Each division highlights its own layer of the illustration on keyboard focus or hover. Reduced motion keeps the layers in place.

Keep service descriptions and links available without JavaScript. The directory links to the interactive examples after the last division.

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
