# Repository layout

## Current layout (high level)

```
salary-calculator-am/
├── .changeset/
├── .github/workflows/
│   ├── ci.yml
│   └── changesets.yml
├── docs/                       # all documentation (see docs/00-index.md)
│   ├── project/
│   ├── contributing/
│   ├── embedding-guide.md      # embed stub / outline
│   └── 00-index.md
├── shared/
│   └── tsconfig.base.json      # shared TS compiler defaults
├── apps/
│   ├── demo-web/               # Vite demo (main + iframe-lab + react-smoke)
│   ├── demo-react/
│   ├── demo-webcomponent/
│   ├── demo-iframe/
│   └── demo-ssr/
├── tests/
│   ├── e2e/
│   └── fixtures/
├── packages/
│   ├── core/
│   ├── web-component/
│   ├── iframe-host/
│   ├── react/
│   ├── ssr-enhancer/
│   └── demo-widget-chrome/     # private; shared demo host UI
├── scripts/
├── config.schema.json
├── package.json
├── pnpm-workspace.yaml
├── eslint.config.mjs
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
├── README.md
├── LICENSE
└── AGENT.md                    # pointer to docs/contributing/agent.md
```

## Workflows

- **`ci.yml`** — lint, type-check, test, build (and E2E when configured).
- **`changesets.yml`** — version PRs and npm publish via Changesets (not `release.yml`).

## Packages (intended)

| Path | Package name | Role |
|------|----------------|------|
| `packages/core` | `@salary/core` | Calculation engine and config validation |
| `packages/web-component` | `@salary/web-component` | `<salary-calculator>` thin adapter |
| `packages/iframe-host` | `@salary/iframe-host` | Iframe child mount + parent `postMessage` helpers (`post-messaging.ts`) |
| `packages/react` | `@salary/react` | Thin React wrapper around `<salary-calculator>` |
| `packages/ssr-enhancer` | `@salary/ssr-enhancer` | `enhanceSalaryWidget()` for progressive enhancement |
| `packages/demo-widget-chrome` | `@salary/demo-widget-chrome` | **Private** — `SalaryWidgetPage` + `widget-page.css` for demos |
| `apps/demo-web` | `@salary/demo-web` | Vite demo: React + `hrm_ui_lib` chrome, `iframe-lab.html`, `react-smoke.html` |
| `apps/demo-ssr` | `@salary/demo-ssr` | Express + SSR HTML + client bundle using `@salary/ssr-enhancer` |

## Current source layout

```
packages/core/src/
  engine.ts, config.ts, localization.ts, index.ts, index.test.ts
packages/web-component/src/
  salary-calculator-element.ts, index.ts
packages/iframe-host/src/
  index.ts, child.ts, parent.ts, post-messaging.ts, post-messaging.test.ts
packages/react/src/
  index.tsx, jsx-intrinsics.d.ts
packages/ssr-enhancer/src/
  index.ts, index.test.ts
packages/demo-widget-chrome/src/
  SalaryWidgetPage.tsx, OptionsCard.tsx, …, widget-page.css, index.ts
apps/demo-web/
  index.html, iframe-child.html, iframe-lab.html, react-smoke.html, src/*
tests/fixtures/
  armenia-2026.json
tests/e2e/
  smoke.spec.ts, iframe.spec.ts, react.spec.ts
```

For delivery and CI details see [07-monorepo-and-delivery.md](../07-monorepo-and-delivery.md).
