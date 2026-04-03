# Salary Calculator AM - Armenia 2026

Monorepo for an embeddable Armenia 2026 payroll calculator.

- `@salary/core` implements the documented 2026 gross-to-net and net-to-gross rules.
- Golden fixtures cover canonical Armenia 2026 salary scenarios.
- `@salary/web-component` registers `<salary-calculator>` and delegates all payroll logic to core.
- `@salary/iframe-host` and `@salary/react` provide iframe messaging and a thin React wrapper.
- `apps/demo-web` is the Vite demo (main calculator page, iframe lab, React smoke).

**Design system (host UI):** Pages and forms that wrap the widget should follow the **HRM UI Library** (`hrm_ui_lib`). See [docs/08-design-system-hrm.md](docs/08-design-system-hrm.md) and [Decision 11](docs/06-technical-decision-log.md).

Normative references:

- Domain math: [docs/03-domain-spec-armenia-2026.md](docs/03-domain-spec-armenia-2026.md)
- Research/provenance: [docs/02-research-report-armenia-2026.md](docs/02-research-report-armenia-2026.md)
- Security and release decisions: [docs/06-technical-decision-log.md](docs/06-technical-decision-log.md)
- Delivery phases: [docs/project/plan.md](docs/project/plan.md)

## Implemented slice

### `@salary/core`

- Gross to net and net to gross for Armenia 2026
- Strict config validation with defaults aligned to the domain spec
- Deduction breakdown, warnings, assumptions; localized strings for `en` and `hy-AM`

### `@salary/web-component`

- Registers `<salary-calculator>` with `config` and `locale`
- Emits `salary-calculated`; themes via CSS custom properties (`--salary-*`)

### `@salary/iframe-host` / `@salary/react`

- Iframe child mount and parent `postMessage` helpers with explicit origins
- React `SalaryCalculator` component (thin adapter)

### `apps/demo-web` (and related demos)

- Interactive scenario panel, embed snippet preview, iframe and React smoke HTML entries (`demo-web`)
- **`@salary/demo-widget-chrome`** (private): shared HRM host page used by `demo-web`, `demo-react`, `demo-webcomponent`, and the `demo-iframe` child for identical layout and styling
- **`apps/demo-ssr`**: Express server-rendered fallback + **`@salary/ssr-enhancer`** client bundle (`pnpm dev` in that app runs `vite build` then the server)

## Development

Requires Node 20+ in CI and a recent `pnpm`.

```bash
pnpm install
pnpm lint
pnpm type-check
pnpm test
pnpm build
pnpm exec playwright install --with-deps
pnpm test:e2e
```

For a combined local baseline:

```bash
pnpm repo:check
```

## Repository map

- Docs index: [docs/00-index.md](docs/00-index.md)
- Design system: [docs/08-design-system-hrm.md](docs/08-design-system-hrm.md)
- Delivery and CI: [docs/07-monorepo-and-delivery.md](docs/07-monorepo-and-delivery.md)
- Repository shape: [docs/project/repository-layout.md](docs/project/repository-layout.md)
- Agent guidance: [AGENT.md](AGENT.md)

## License

[MIT](LICENSE)
