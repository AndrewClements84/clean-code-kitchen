# Security

## Application boundaries

Clean Code Kitchen is a static learning application with no authentication system, backend, payments, external API, or secrets. Educational payments and order scenarios are simulations only. Workshop selections run predefined local functions; the application does not execute learner-supplied code.

All code snippets and user notes are rendered as text through React. Browser-storage values are parsed defensively and validated against known preferences and lesson IDs. Storage failures are handled with an in-page notice. Exported notes are plain text.

Progress, theme preferences, accessibility preferences, and notes live in localStorage. They are not encrypted or synced. Do not use notes for credentials or confidential information. Clearing browser data removes these records. Hosting infrastructure can still generate standard access logs.

## Content Security Policy

The HTML includes a CSP that restricts resources to the same origin, blocks inline and third-party scripts, disables plugins, forms, and workers, and upgrades insecure requests. Inline styles remain allowed for compatibility with the development toolchain; arbitrary inline JavaScript is not allowed. Source maps are disabled in production builds.

For full HTTP-level protection, configure the following response headers on your host. The bundled `public/_headers` applies them only on hosts implementing the `_headers` convention. A static meta tag cannot enforce `frame-ancestors` or HSTS, so verify real response headers before relying on those protections.

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; worker-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
X-Frame-Options: DENY
Strict-Transport-Security: max-age=31536000
```

Enable HSTS only on a host you control that consistently serves HTTPS. No API keys belong in this repository or a `VITE_*` variable: Vite client variables are public build output. If a future feature needs a secret, introduce a server boundary and document its threat model first.

## Maintenance

- Use the committed lockfile with `npm ci`.
- Review Dependabot updates and run `npm audit` regularly.
- GitHub Actions runs with `contents: read` and does not receive application secrets.
- Keep dependencies minimal and do not introduce a runtime CDN.
- Revisit the security model before adding accounts, remote notes, arbitrary code execution, or integrations.

## Reporting a vulnerability

Use GitHub private vulnerability reporting if enabled, or contact the repository owner privately through an existing trusted channel. Do not put credentials, exploit details involving real user data, or personal information into a public issue. For ordinary non-sensitive defects, use the bug report template.
