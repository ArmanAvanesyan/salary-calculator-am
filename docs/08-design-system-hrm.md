# Design system — HRM UI Library (host UI)

This document is the canonical reference for **visual design and UI composition** around the salary calculator in **React host applications** and in this repository’s **demo app**. It does not change payroll rules; those remain in [`@salary/core`](../packages/core) and the domain specs.

## Upstream

| Resource | URL / package |
|----------|----------------|
| Source repository | [github.com/hrmuilibrary/hrm_ui_library](https://github.com/hrmuilibrary/hrm_ui_library) |
| npm package | `hrm_ui_lib` (install e.g. `pnpm add hrm_ui_lib`; pin major version in production apps) |
| Global styles (typical) | `hrm_ui_lib/assets/styles/styles.css` |
| Component catalog | Storybook in the upstream repo (see upstream README) |

Verify the latest version on npm before locking dependency ranges in your app.

## Purpose and scope

- **In scope:** Page chrome, layout, typography, and form controls on **host pages** that wrap `<salary-calculator>` or `@salary/react`’s `SalaryCalculator`. Examples: internal HR tools, the [`apps/demo-web`](../apps/demo-web) scenario panel, marketing pages with an embedded widget.
- **Out of scope for HRM inside packages:** Re-implementing or duplicating **calculation logic** in UI components. Adapters stay thin ([05-architecture.md](05-architecture.md)).

## Where HRM applies

- **React embedders:** Import global HRM styles once, then compose layout and inputs from `hrm_ui_lib` (see upstream import paths such as `hrm_ui_lib/components/Button`). Wrap `SalaryCalculator` from [`@salary/react`](../packages/react) inside HRM layout primitives.
- **Documentation examples** that show full pages should prefer patterns consistent with HRM (spacing, form patterns, buttons).
- **In-repo demos** (`demo-web`, `demo-react`, `demo-webcomponent`, `demo-iframe` child) share one implementation: [`@salary/demo-widget-chrome`](../packages/demo-widget-chrome) (`SalaryWidgetPage` + `widget-page.css`). Iframe embeds may instead use a **widget-only** child and `--salary-*` only; see [embedding-guide.md](../embedding-guide.md) § Iframe.

## Web component (`<salary-calculator>`) and Shadow DOM

The custom element renders inside **Shadow DOM** with its own stylesheet. It does **not** automatically inherit HRM component classes or SCSS.

Hosts should:

1. **Theme the widget** using CSS custom properties exposed on `:host` (see [Decision 8](06-technical-decision-log.md)). Defaults are defined in [salary-calculator-element.ts](../packages/web-component/src/salary-calculator-element.ts) (e.g. `--salary-font-family`, `--salary-color-text`, `--salary-card-bg`, `--salary-color-border`, `--salary-color-error`, `--salary-card-radius`, `--salary-card-padding`, `--salary-card-shadow`).

2. **Optionally map** design tokens from your HRM-based app into those variables on the host element, for example:

| Host intent | Suggested `--salary-*` target |
|-------------|-------------------------------|
| Body / UI font stack | `--salary-font-family` |
| Primary text colour | `--salary-color-text` |
| Secondary / helper text | `--salary-color-muted` |
| Borders and dividers | `--salary-color-border` |
| Card surfaces | `--salary-card-bg`, `--salary-card-bg-end` |
| Error text | `--salary-color-error` |
| Corner radius / padding / shadow | `--salary-card-radius`, `--salary-card-padding`, `--salary-card-shadow` |

Exact HRM token names live in the upstream SCSS; map by value or by shared design tokens your team maintains.

## Iframe embedding

Iframe **child** documents may load HRM global CSS only if **security and bundle budget** allow (same trust model as any third-party stylesheet). [Decision 9](06-technical-decision-log.md) remains authoritative for `sandbox` and `postMessage` origin checks. Prefer passing **theme hints** via `postMessage` or URL parameters and mapping them to `--salary-*` on the widget rather than pulling the full HRM bundle into untrusted embeds when unnecessary.

## Versioning `hrm_ui_lib`

- Use an explicit semver range (e.g. `^3.1.0`) or pin a version for reproducible builds.
- Major upgrades may change class names or tokens; re-check token mapping and visual regression after bumps.

## Vite and dependency pre-bundling

`hrm_ui_lib` ships modern ES syntax. If **Vite**’s dev-server pre-bundle fails with errors such as “Transforming destructuring … is not supported yet”, set dependency optimization to a modern target (this repo does this in [`apps/demo-web/vite.config.ts`](../../apps/demo-web/vite.config.ts)):

```ts
optimizeDeps: {
  esbuildOptions: { target: "es2022" }
}
```

Production `vite build` should also use a modern `build.target` where applicable.

## Related decisions

- [Decision 8 — Styling & Theming](06-technical-decision-log.md): CSS variables for the web component; HRM complements this for **host** UI.
- [Decision 11 — Canonical design system for host UI](06-technical-decision-log.md): names HRM as the default design system for product-facing calculator chrome.
