# Validation

Validated on 6 December 2026 against the production build.

- ESLint: passed.
- TypeScript strict type check: passed.
- Prettier formatting check: passed.
- Vitest: 22 tests passed.
- Playwright / Chromium: 17 tests passed; one desktop instance of the mobile-only navigation test was intentionally skipped.
- Browser checks cover the complete five-lesson course, incorrect answers, workshop prerequisites, persistence, browser and manual theme changes, safe note rendering/export, keyboard controls, mobile focus containment, and responsive layout.
- Axe WCAG 2 A/AA and WCAG 2.1 A/AA automated checks passed for the menu, lesson introduction, workshop, quiz, recipe book, notes, and accessibility dialog in the tested themes and viewports.
- Visual review: desktop light and dark themes, mobile menu, and mobile lesson. Screenshots are in `docs/images/`.
- `npm audit --audit-level=low`: zero known vulnerabilities in the locked dependency tree at the time of validation.

This is not a claim of comprehensive accessibility certification or a penetration test. Browser automation uses Chromium (including a mobile viewport), not a real iPhone or Safari. Assistive-technology testing and deployment response-header verification remain separate from the automated suite.
