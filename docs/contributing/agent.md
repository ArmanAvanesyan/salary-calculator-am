# Instructions for AI coding agents

## Project

Salary calculator for Armenia 2026: one shared core (`@salary/core`) and thin embedding adapters.

## Commands

- `pnpm setup` — first-time setup (install, optional hooks)
- `pnpm dev` — builds core + adapters, then starts `@salary/demo-web` (Vite, http://127.0.0.1:4173)
- `pnpm build` — production build for workspace packages
- `pnpm test` — unit tests (Vitest)
- `pnpm test:e2e` — Playwright tests
- `pnpm repo:check` — lint + type-check + unit tests

## Core rules

1. All calculation logic lives in `@salary/core`.
2. Adapters must not encode business rules; they only wire I/O and UI.
3. Config is JSON — validate against the schema before use.
4. No `eval()` or `new Function()`.
5. Every **public** exported function should have JSDoc.

## Host UI and design system

When changing [`apps/demo-web`](../../apps/demo-web), [`packages/demo-widget-chrome`](../../packages/demo-widget-chrome), React smoke pages, or any **host-facing** layout/forms around the calculator, follow **[`08-design-system-hrm.md`](../08-design-system-hrm.md)** (HRM UI Library: `hrm_ui_lib`). Do not move payroll rules into UI components; keep adapter boundaries.

## Repository layout

```
apps/
  demo-web/       # Vite demo (main page, iframe-lab, react-smoke)
  demo-react/, demo-webcomponent/, demo-iframe/, demo-ssr/
packages/
  core/                 # pure calculation engine
  web-component/        # thin custom-element adapter
  iframe-host/          # iframe postMessage helpers + child mount
  react/                # thin React wrapper around <salary-calculator>
  ssr-enhancer/         # @salary/ssr-enhancer (progressive enhancement)
  demo-widget-chrome/   # private shared HRM host page for demos
```

Authoritative tree notes: [project/repository-layout.md](../project/repository-layout.md).

## Testing

- Golden master fixtures: `tests/fixtures/armenia-2026.json`
- Core coverage: `packages/core/src/index.test.ts`; iframe-host unit test: `packages/iframe-host/src/post-messaging.test.ts`
- E2E: `tests/e2e/*.spec.ts` against `apps/demo-web`
- Expand adapter-level scenarios only when they still delegate all payroll logic to core.

## Security

**Canonical defaults:** [06-technical-decision-log.md](../06-technical-decision-log.md) — Decision 9.

Summary:

- **Iframe `sandbox`:** `allow-same-origin allow-scripts allow-forms` — remove tokens you do not need (e.g. omit `allow-forms` if there are no forms).
- **postMessage:** validate `event.origin` against an allowlist.
- **Config:** JSON Schema validation; use strict unknown-field rejection when the validator supports it.
- **User-facing strings:** sanitize before injecting into DOM.

Example sandbox presets for different embed modes: `packages/iframe-host/platform-overrides.js` (do not treat as security policy by itself).

## Release

- Use `pnpm changeset` for user-facing package changes.
- Publishing is automated via Changesets on the default branch when NPM tokens and workflow are configured.

## Documentation map

Full index: [00-index.md](../00-index.md).
