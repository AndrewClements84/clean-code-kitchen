# Contributing

Keep the kitchen approachable. Prefer a small, understandable change over a new abstraction without a demonstrated need.

1. Create a branch from `main`.
2. Install with `npm ci`.
3. Make a focused change. Keep lesson content in `src/lessons.ts` and update workshop simulations when examples change.
4. Run `npm run check` and `npm run format:check`.
5. For changes affecting learner interactions or layout, run `npm run test:e2e` and review both themes at desktop and mobile sizes.
6. Open a pull request explaining the learner-facing change and the checks performed.

`main` requires a pull request, an up-to-date branch, passing **Build, tests, and accessibility** checks, resolved review conversations, and linear history. These rules also apply to administrators. Force pushes and branch deletion are blocked. Peer approval is optional so the repository owner can maintain the project independently.

TypeScript is currently pinned to 6.0.3 because `typescript-eslint` 8.74.0 requires TypeScript below 6.1. Dependabot temporarily ignores the incompatible TypeScript 7 release line. Revisit that exception when upgrading the compiler and lint tooling together; do not bypass peer dependency validation with `--force` or `--legacy-peer-deps`.

## Content standards

- Define a principle accurately before using an analogy.
- Include a concrete reason to change, an honest behavioural contract, or a real dependency direction.
- Explain why plausible alternatives fail. Do not present SOLID as a requirement to create more classes.
- Keep examples short, independently understandable, and consistent with their scenario checks.
- Include an edge case and a transfer question outside the pizza domain.
- Do not mark a design review as an executed compiler or runtime test.

## Accessibility standards

Use semantic elements, visible focus, and native controls. Do not encode meaning with colour alone. Respect reduced motion. All actions must work with a keyboard, and feedback should be announced without unexpectedly moving focus. Check contrast in both themes. New imagery must have meaningful alt text or be explicitly decorative.

## Assets and security

Use original or explicitly licensed assets, document their source and licence, and serve them locally. Do not commit secrets, build output, test recordings, or personal notes. Never evaluate learner input as application code.
