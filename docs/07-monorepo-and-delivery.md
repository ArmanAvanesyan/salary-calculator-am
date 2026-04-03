# Monorepo and delivery

## Package layout

Workspace packages under `packages/`:

| Path | npm name | Role |
|------|----------|------|
| `packages/core` | `@salary/core` | Calculation engine, config validation |
| `packages/web-component` | `@salary/web-component` | Minimal custom element adapter |
| `packages/iframe-host` | `@salary/iframe-host` | Iframe `postMessage` helpers and child mount |
| `packages/react` | `@salary/react` | Thin React wrapper around `<salary-calculator>` |
| `packages/ssr-enhancer` | `@salary/ssr-enhancer` | Progressive enhancement for server-rendered HTML → `<salary-calculator>` |
| `packages/demo-widget-chrome` | `@salary/demo-widget-chrome` | **Private** — shared HRM demo host page only |
| `apps/demo-web` | `@salary/demo-web` | Vite demo app; host UI uses `hrm_ui_lib` ([08-design-system-hrm.md](08-design-system-hrm.md)) |
| `apps/demo-ssr` | `@salary/demo-ssr` | Express SSR sample + Vite client bundle (`ssr-client.js`, `widget-page.css`) |

Directory tree and workflow file names: [project/repository-layout.md](project/repository-layout.md).

## Core rules

- Business logic only in `@salary/core`.
- Adapters are thin; no duplicated payroll rules in UI-only packages.
- Human-readable payroll labels/messages are localized in `@salary/core`; adapters should reuse that surface instead of redefining deduction text.
- **TypeScript:** shared compiler defaults live in [`shared/tsconfig.base.json`](../shared/tsconfig.base.json). Root [`tsconfig.json`](../tsconfig.json) extends that file and sets workspace-wide `noEmit` / exclusions. Package-level `tsconfig.json` files can extend the same base when added.

## Testing

- **Unit / golden:** Vitest — currently `packages/core/src/index.test.ts`.
- **Golden fixtures:** `tests/fixtures/armenia-2026.json`.
- **E2E:** Playwright in `tests/e2e/` against `apps/demo-web` (Chromium, Firefox, WebKit).

## CI/CD

- **CI:** `.github/workflows/ci.yml` — install, lint, type-check, tests, build, Playwright browser install, and smoke E2E.
- **Versioning:** `.github/workflows/changesets.yml` — Changesets remains wired, but publish readiness should track actual package maturity.

## Versioning

- [Changesets](https://github.com/changesets/changesets) and semantic versioning.
- Keep `.changeset/config.json` `ignore` list aligned with packages that actually exist.

## Definition of done

- Outputs match domain spec and golden scenarios.
- Config validates against `config.schema.json`.
- No payroll rules implemented only inside adapters.
