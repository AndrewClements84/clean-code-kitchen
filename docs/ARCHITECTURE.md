# Architecture decisions

## React + TypeScript + Tailwind + Vite

The product is an interactive course with local state. React provides component composition and state; TypeScript makes course data and interface examples explicit; Tailwind provides utilities alongside a small theme-token stylesheet; Vite builds static assets. No server requirement currently justifies Next.js or Express.

## Routing and persistence

Hash routes (`#home`, `#lesson/s`, `#recipes`, `#notes`) work on static hosts and repository subpaths. Invalid routes fall back to the menu. Browser back and forward update the route. Main content receives focus on route changes.

Only complete lesson IDs are persisted. An in-progress workshop resets when its lesson is left or reloaded. This keeps the first version understandable; partially completed lesson state can be added if learner feedback demonstrates the need.

Storage keys are versioned. Read paths validate JSON and types. Writes report failure visibly instead of crashing. There is no remote state or cross-device synchronisation.

## Exercises

Lesson content lives in `lessons.ts`; `workshop.ts` models each displayed alternative using a bounded implementation. These simulations are deliberately authored rather than compiled from the displayed text. Some checks execute behaviour; others explicitly review a design property. Tests require every correct alternative to pass and every flawed alternative to fail.

A free-form executable editor would require a different execution boundary, resource limits, and a separate security review. It is outside the first version.

## Presentation and assets

The stylesheet uses semantic CSS variables for both themes and Tailwind v4 utility classes for simple layout. The visual direction uses near-black surfaces, violet/cyan accents, geometric Sora headings, a light counterpart, and an interactive before/after code preview. Sora and DM Sans are self-hosted. Reference pages reuse the same source content as lessons. Mobile navigation uses a drawer; desktop uses a top navigation bar.

## Future courses

Add a second course only when its actual needs are known. At that point introduce typed course metadata and routes, keeping rendering separate from lesson content and exercise checking. Do not pre-build an LMS, authentication layer, dependency injection container, or plugin framework.
