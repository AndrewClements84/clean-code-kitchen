# Validation

Validated on 6 December 2026 against the production build.

- ESLint: passed.
- TypeScript strict type check: passed.
- Prettier formatting check: passed.
- Vitest: 22 tests passed.
- Playwright / Chromium: 20 tests passed; two redundant project instances of viewport-specific tests were intentionally skipped.
- Browser checks cover the complete five-lesson course, incorrect answers, workshop prerequisites, persistence, browser and manual theme changes, safe note rendering/export, keyboard controls, mobile focus containment, and responsive layout.
- Axe WCAG 2 A/AA and WCAG 2.1 A/AA automated checks passed for the menu, lesson introduction, workshop, quiz, recipe book, notes, and accessibility dialog in the tested themes and viewports.
- Visual review: the neon redesign in desktop light and dark themes, the reported 891px viewport, and mobile. The before/after preview is checked as an interactive example. Enlarged-text layout checks cover 360, 390, 580, 760, 761, 891, 1024, and 1440px. Screenshots are in `docs/images/`.
- `npm audit --audit-level=low`: zero known vulnerabilities in the locked dependency tree at the time of validation.

This is not a claim of comprehensive accessibility certification or a penetration test. Browser automation uses Chromium (including a mobile viewport), not a real iPhone or Safari. Assistive-technology testing and deployment response-header verification remain separate from the automated suite.
