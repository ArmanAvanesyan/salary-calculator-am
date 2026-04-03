# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm setup          # First-time: install deps and configure git hooks
pnpm dev            # Build deps, then start @salary/demo-web (http://127.0.0.1:4173)
pnpm dev:ssr        # Build core, web-component, demo-widget-chrome, ssr-enhancer, then demo-ssr (client Vite build + Express)
pnpm build          # Build all workspace packages
pnpm test           # Run Vitest unit tests (once)
pnpm test:watch     # Vitest in watch mode
pnpm test:e2e       # Run Playwright E2E smoke tests
pnpm lint           # ESLint check
pnpm type-check     # TypeScript check (no emit)
pnpm repo:check     # Full local verification: lint + type-check + test
pnpm clean          # Remove dist, node_modules, caches
```

Run a single Vitest test file:
```bash
pnpm exec vitest run packages/core/src/index.test.ts
```

Run a single Playwright test:
```bash
pnpm exec playwright test --grep "renders"
```

## Architecture

This is a pnpm monorepo. The key constraint: **all payroll calculation logic lives in `@salary/core`**. Adapter packages are thin I/O wrappers only.

### Packages

| Package | Name | Role |
|---|---|---|
| `packages/core/` | `@salary/core` | Pure calculation engine — `calculateSalary()`, `resolveCalculatorConfig()`, localization helpers, TypeScript types. No DOM. |
| `packages/web-component/` | `@salary/web-component` | Registers `<salary-calculator>` custom element. Accepts `config` (JSON string) and `locale` attributes. Emits `salary-calculated` events. Delegates all math to core. |
| `packages/iframe-host/` | `@salary/iframe-host` | `postMessage` helpers (`postMessageSafe`, `isAllowedOrigin`) plus `parent.ts` / `child.ts` mount helpers. |
| `packages/react/` | `@salary/react` | Thin React wrapper: sets `config`/`locale` props on `<salary-calculator>` and forwards the `salary-calculated` event. All math stays in core. |
| `packages/demo-widget-chrome/` | `@salary/demo-widget-chrome` | **Shared React UI shell** used by all React-based demos. Contains `SalaryWidgetPage`, `SalaryInputCard`, `OptionsCard`, `LocaleToggle`, `ThemeToggle`, `useTheme`, `i18n`, and `widget-page.css`. Built with HRM UI Library. |
| `packages/ssr-enhancer/` | `@salary/ssr-enhancer` | Server-side rendering helpers for the SSR demo. |

### Apps

| App | Name | Description |
|---|---|---|
| `apps/demo-web/` | `@salary/demo-web` | Vite multi-page app. Entry points: `index.html` (web component), `iframe-lab.html` (live postMessage tester), `react-smoke.html`, `iframe-child.html`. Imports `SalaryWidgetPage` from `@salary/demo-widget-chrome`. |
| `apps/demo-react/` | `@salary/demo-react` | Standalone React demo. Imports `SalaryWidgetPage` from `@salary/demo-widget-chrome`. |
| `apps/demo-webcomponent/` | `@salary/demo-webcomponent` | Vanilla JS + HTML demo using `<salary-calculator>` directly. Uses HRM CSS class names on plain HTML (no React). |
| `apps/demo-iframe/` | `@salary/demo-iframe` | Vanilla JS iframe sandbox demo. Host page + `child.html` communicate via postMessage using `@salary/iframe-host`. |
| `apps/demo-ssr/` | `@salary/demo-ssr` | Express + Vite SSR demo using `@salary/ssr-enhancer`. |

### Shared UI shell (`@salary/demo-widget-chrome`)

All React demos (`demo-web`, `demo-react`) import their entire UI from this package — **do not duplicate UI logic in the apps themselves**. The package owns:

- `SalaryWidgetPage` — 3-zone layout (input card / options card / web component)
- `SalaryInputCard` — amount input + direction tabs (gross↔net)
- `OptionsCard` — IT benefit switcher, health insurance switcher, pension radio group
- `LocaleToggle` / `ThemeToggle` — HRM `Tab` component, `secondary` + `small`
- `useTheme` — reads/writes `localStorage['demo-theme']`, applies `data-theme` on `<html>`
- `i18n` — EN / hy-AM / ru string map; `t(key, locale)` helper
- `widget-page.css` — layout tokens, zone grid, card styles, mobile breakpoints

### Design system

All demos use **HRM UI Library** (`hrm_ui_lib: "^3.1.0"`). Key component usage:

| HRM Component | Props used | Notes |
|---|---|---|
| `Tab` | `type="secondary" size="small"` | Locale toggle, theme toggle, direction toggle |
| `Switcher` | `hasSpaceBetween size="small"` | IT benefit, health insurance toggles |
| `RadioGroup` | — | Pension participation (none / voluntary / mandatory) |
| `Input` | `size="large"` | Salary amount input |

Vanilla demos (`demo-webcomponent`, `demo-iframe`) use HRM CSS class names directly on plain HTML:
- Tabs: `tabs-container > tabs-header-container > .tab.tab--small[.tab--selected]`
- Switcher: `.switcher.switcher--space-between > p.body.body-standard + label.controller.controller--switch`
- Input: `.input.input--large > .input__inner > input`

### Config-driven design

All calculation behavior is controlled by `CalculatorConfig`, validated against `config.schema.json`. No hardcoded tax rates or rules — adapters pass config to core, core validates and computes.

### Theme system

- Always write explicit `data-theme="light"|"dark"` on `<html>` (never omit the attribute).
- Inline `<script>` in `<head>` reads `localStorage['demo-theme']` and sets `data-theme` before first paint (FOUC prevention).
- HRM lib uses `[data-theme=dark]` ancestor selector.

### Testing

- **Unit tests**: `packages/core/src/index.test.ts` (golden fixtures in `tests/fixtures/armenia-2026.json`, 5 canonical gross-to-net cases) and `packages/iframe-host/src/post-messaging.test.ts`
- **E2E tests**: `tests/e2e/*.spec.ts` via Playwright against `apps/demo-web` (Chromium, Firefox, WebKit)

### Key docs

- `docs/contributing/agent.md` — agent instructions and core rules
- `docs/03-domain-spec-armenia-2026.md` — payroll calculation rules
- `docs/05-architecture.md` — core + adapter design
- `docs/06-technical-decision-log.md` — security defaults (iframe sandbox, postMessage)
- `docs/08-design-system-hrm.md` — HRM UI Library for host pages and demo chrome
