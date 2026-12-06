# Clean Code Kitchen

**Small lessons. Better code.**

A welcoming, interactive introduction to SOLID for students and junior developers. Refactor a pizza shop one principle at a time, then test your understanding in a different domain.

![Clean Code Kitchen — neon dark theme with an interactive before-and-after TypeScript example](docs/images/kitchen-preview.jpg)

See the full [dark theme](docs/images/kitchen-dark.jpg), [light theme](docs/images/kitchen-light.jpg), and [mobile layout](docs/images/kitchen-mobile.jpg).

Built with **React, TypeScript, Tailwind CSS, and Vite**. The application is static: no backend, accounts, API keys, analytics, or external API dependency.

## The menu

| Recipe | Principle             | Kitchen dilemma                    |
| ------ | --------------------- | ---------------------------------- |
| 01     | Single Responsibility | The overworked pizza chef          |
| 02     | Open/Closed           | The ever-growing discount menu     |
| 03     | Liskov Substitution   | The suspiciously generous discount |
| 04     | Interface Segregation | The printer that cannot fax        |
| 05     | Dependency Inversion  | A checkout with options            |

Each lesson has a prediction question, annotated TypeScript examples, a guided refactoring workshop, scenario checks, a transfer quiz, and a discussion of tradeoffs. All lessons are available immediately; completion requires passing the workshop and transfer quiz.

The workshop is **a guided simulation, not a free-form code editor or TypeScript compiler**. Learners choose between authored implementations. Checks run bounded examples and explicit design reviews; no learner-supplied JavaScript is evaluated.

## Run locally

Use Node.js 22.12 or newer (Node 24 LTS is used in CI).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production preview:

```sh
npm run build
npm run preview
```

## Quality checks

```sh
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
npx playwright install chromium
npm run test:e2e
```

Unit tests cover all correct and incorrect workshop alternatives and defensive browser-storage handling. Chromium browser tests cover the complete five-lesson journey, quiz prerequisites, progress persistence, theme detection and overrides, note export and deletion, keyboard navigation, mobile layouts, and automated WCAG A/AA checks with axe.

CI runs these checks on pull requests and pushes to `main`, with read-only repository permissions. Dependabot checks npm and GitHub Actions dependencies weekly. Automatic accessibility tests are a useful baseline, not a substitute for assistive-technology testing.

## Accessibility and personalisation

- System / Light / Dark themes. System follows changes to the browser preference; manual choices persist.
- Device reduced-motion support plus a manual reduced-motion option.
- Optional larger text, visible keyboard focus, a skip link, labelled inputs, native dialog focus management, and announced feedback.
- Mobile navigation has keyboard focus containment and removes hidden navigation from the accessibility tree.
- Colour is accompanied by text or symbols. Code examples scroll independently instead of widening the page.

## Privacy and security

Progress, preferences, and notes are stored in `localStorage` in the current browser profile. Nothing is sent to an application server. Hosting providers may keep normal access logs. Local storage is not encrypted or suitable for secrets; anyone using the same browser profile can read it. Export notes to keep a separate copy.

Code examples are rendered as React text nodes, never injected HTML. There is no `eval`, dynamic function construction, external executable content, or third-party runtime CDN. Fonts, icons, and artwork are served locally. A restrictive Content Security Policy blocks inline/external scripts, plugins, forms, and workers. See [SECURITY.md](SECURITY.md) for deployment headers and reporting.

## Structure

```text
src/
  App.tsx          # Shell, routing, preferences, progress
  pages/           # Course menu, lesson, reference, notes
  lessons.ts       # Typed lesson content and authored examples
  workshop.ts      # Bounded simulations and explicit design checks
  storage.ts       # Validated, versioned browser persistence
  CodeBlock.tsx    # Syntax-coloured text and copy controls
  RefactorPreview.tsx # Interactive before/after example
tests/             # Browser and accessibility tests
docs/              # Architecture and lesson authoring guidance
```

The lesson data is separate from its presentation. New SOLID lessons can reuse the existing flow. Design patterns, DRY, and YAGNI are planned future courses; the UI labels them as coming later. We intentionally avoid a general course engine until another course demonstrates the requirements.

## Deploy

`npm run build` creates `dist/`, which can be served by any static host with HTTPS. Relative asset URLs and hash-based routes support deployment under a repository subdirectory. No route-rewrite rule is needed.

The included `.openai/hosting.json` identifies the ChatGPT Site associated with this project. Private publication is managed through Sites. GitHub stores the source and runs CI; pushing to GitHub alone does not publish a Site update. Configure your chosen static host separately if deploying outside Sites.

Apply the HTTP security headers documented in [SECURITY.md](SECURITY.md). The included `_headers` file is for hosts supporting that convention; do not assume every host applies it.

## Contributing and licence

See [CONTRIBUTING.md](CONTRIBUTING.md), [the lesson guide](docs/LESSONS.md), and [third-party notices](THIRD_PARTY_NOTICES.md). Original code, content, and illustration are under the [MIT licence](LICENSE). Bundled third-party fonts and icons retain their own licences.
