# Browser testing

## Automated (Playwright)

From the repository root:

```bash
pnpm exec playwright install --with-deps
pnpm test:e2e
```

CI runs Chromium, Firefox, and WebKit projects (see `playwright.config.ts`). If Playwright fails to install browsers locally (for example missing system libraries on Linux), install the browsers on a supported host or run Chromium-only by temporarily editing the config.

## Manual Safari (WebKit)

On macOS, Safari does not use Chromium. After `pnpm exec playwright install`, WebKit in Playwright approximates Safari’s engine; for **real Safari**, open the demo dev server (`pnpm dev`), load `http://127.0.0.1:4173/`, and confirm:

- The live widget shows expected totals for the default scenario.
- Locale switching and validation errors behave as on Chromium.

Record the Safari version used when reporting issues.
