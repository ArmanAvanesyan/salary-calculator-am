# Delivery plan — salary-calculator-am

## Mission

Armenia 2026 salary calculator widget: embeddable, configurable, transparent.

## Status snapshot

Status as of 2026-04-04:

- Phase 0 is complete.
- Phase 1 is complete for the current MVP ruleset in `@salary/core`.
- Phase 2 is substantially complete: formal demo app [`apps/demo-web`](../../apps/demo-web), web component polish (CSS variables, expandable breakdown, a11y), Playwright across Chromium / Firefox / WebKit; host UI aligned with **HRM UI Library** in the demo ([`08-design-system-hrm.md`](../08-design-system-hrm.md)).
- Phase 3 is complete: `@salary/iframe-host` (postMessage + origin checks), `@salary/react`, adapter E2E (`iframe.spec.ts`, `react.spec.ts`).
- Phase 4 is in progress: `@salary/ssr-enhancer` and `apps/demo-ssr` integration are implemented; npm publish and broader doc polish remain.

## Phases

### Phase 0 — Foundation (about 3 days)

Status: Complete

- [x] Monorepo
- [x] TypeScript
- [x] Core engine baseline
- [x] Golden tests

### Phase 1 — Core logic (about 5 days)

Status: Complete for the current MVP slice

- [x] How2B 2026 formulas: income tax, pension, stamp, health insurance
- [x] Reverse (net → gross) iterative solver
- [x] Config schema and validator
- [x] Localized labels/messages for `en` and `hy-AM`

### Phase 2 — Web component (about 4 days)

Status: Complete for current scope (ongoing polish optional)

- [x] Custom element with Shadow DOM
- [x] Attribute/property config
- [x] Demo app (`apps/demo-web`) replacing the old smoke harness
- [x] Broader browser validation (Playwright: Chromium, Firefox, WebKit; manual Safari notes in [`contributing/browser-testing.md`](../contributing/browser-testing.md))
- [x] Richer presentation: expandable deduction rows, CSS variables, a11y roles
- [x] Documentation / UX alignment: host UI and docs reference **HRM UI Library** ([`08-design-system-hrm.md`](../08-design-system-hrm.md), [Decision 11](../06-technical-decision-log.md))

### Phase 3 — Iframe and React (about 4 days)

Status: Complete

- [x] Iframe child mount + parent `postMessage` API (`packages/iframe-host`, `post-messaging.ts`)
- [x] React wrapper (`packages/react`)
- [x] Adapter-specific E2E tests

Constraints (unchanged):

- **postMessage origin:** explicit allowlist; never `'*'`.
- **Iframe sandbox:** `allow-same-origin allow-scripts allow-forms` unless tightened further.
- **React wrapper:** thin adapter only; delegate all calculation to `@salary/core`.

### Phase 4 — SSR and polish (about 4 days)

Status: In progress (SSR slice landed; publish optional)

- [x] SSR static fallback and enhancer script (`@salary/ssr-enhancer`, [`apps/demo-ssr`](../../apps/demo-ssr))
- [ ] Documentation polish for production usage (ongoing)
- [ ] Release to npm

Current state:

- `mountIframeChild` supports late-mounted `<salary-calculator>` (e.g. React demos inside iframe children).
- Changesets is wired; publish readiness follows package maturity and release validation.

## Success criteria

- [x] All golden master tests pass.
- [x] Web component bundle < 50 KB gzipped.
- [x] No systematic runtime errors in Chromium, Firefox, WebKit (Playwright E2E); manual Safari smoke documented.
- [x] Configurable without rebuild (runtime config).

Notes:

- Current `@salary/web-component` bundle remains small relative to the 50 KB gzipped budget.
- `pnpm repo:check` and `pnpm test:e2e` are part of local/CI verification when browsers are installed.

## What remains from the phased monorepo target

Near-term:

1. Phase 4: npm publish when ready; continue embedding / ops docs as needed.
2. Keep the single-toolchain approach (tsup) unless a deliberate migration is approved.
3. Optional: deeper HRM component usage in demo or additional `--salary-*` mappings as design tokens evolve.

Later:

1. Add `tests/integration/` when cross-package behaviours warrant it beyond E2E.
2. `shared/types` only if multiple non-core packages need a stable shared interface (interfaces remain primarily in `@salary/core`).

Product principles (unchanged):

- Functional API (`calculateSalary()`) in core; adapters thin.
- Localization and deduction breakdown stay in core’s output contract.
- Reverse calculation (net → gross) stays in core.
- Armenia 2026 scope only (no generic multi-jurisdiction abstraction).

See also [use-cases.md](use-cases.md) and [features-capabilities.md](features-capabilities.md).
