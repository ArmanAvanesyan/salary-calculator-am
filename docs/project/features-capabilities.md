# Features and capabilities (Armenia 2026)

Capability matrix for the salary calculator. Authoritative formulas and thresholds live in [03-domain-spec-armenia-2026.md](../03-domain-spec-armenia-2026.md) and [02-research-report-armenia-2026.md](../02-research-report-armenia-2026.md).

## Core calculation (How2B 2026 model)

| Feature | Description |
|---------|-------------|
| Gross → Net | Net after mandatory deductions |
| Net → Gross | Iterative solver from target net |
| Monthly salary (MVP) | Year/month selection (2026+); other frequencies later |
| Income tax | 20% standard or 10% R&D incentive |
| Pension (social) | Piecewise: 5% to 500k AMD, then 10% − 25k to 1,125k, cap 87.5k |
| Stamp duty (2026) | ≤1,000,000 → 1,000 AMD; above → 15,000 AMD |
| Health insurance (2026) | Co-pay bands: 0 (≤200k), 300, 3,300, 10,800 (>1M) |
| Pension participation | Birth-year cohort (mandatory born ≥1974 per spec) |
| IT-certified employer | Reserved for future rule variants |
| Micro-entrepreneur | Separate regime; simplified handling in MVP |
| Stamp duty payer | Employee (deduct) vs employer (not from net) |
| Additional income | Bonus, vacation pay, final settlement aggregated |

## UI and UX

| Feature | Description |
|---------|-------------|
| Real-time update | Debounced recalculation |
| Expandable breakdown | Per-deduction lines with rates/thresholds |
| Annual / monthly toggle | Monthly and ×12 display |
| Scenario comparison | Side-by-side salaries |
| Error handling | Validation messages |
| Accessibility | Keyboard, ARIA, screen readers |
| Visual consistency (full-page hosts) | Page chrome and forms follow [HRM UI Library](https://github.com/hrmuilibrary/hrm_ui_library) per [08-design-system-hrm.md](../08-design-system-hrm.md); widget shell uses `--salary-*` variables |

## Embedding and integration

| Feature | Web Component | Iframe | React | SSR |
|---------|---------------|--------|-------|-----|
| Zero-dependency embed | Yes | Yes | No | Yes |
| Event emission | Custom events | postMessage | callbacks | Custom events |
| Programmatic config | Attribute/property | postMessage | props | data-config |
| Style encapsulation | Shadow DOM + CSS vars | Isolated | CSS modules | Global (optional) |
| Multiple instances | Yes | Yes | Yes | Yes |
| Lazy loading | Yes | Yes | Yes | Yes |

**SSR column:** Progressive enhancement is implemented in-repo via **`@salary/ssr-enhancer`** and the sample app **`apps/demo-ssr`** (see [embedding-guide.md](../embedding-guide.md#4-ssr--progressive-enhancement)).

## Performance and security

| Feature | Target |
|---------|--------|
| Bundle size (core) | < 20 KB gzipped |
| Web component bundle | < 50 KB gzipped |
| First interactive | < 500 ms (Moto G4-class) |
| No `eval()` | Enforced by linter |
| Iframe sandbox | Default per [06-technical-decision-log.md](../06-technical-decision-log.md) (Decision 9): `allow-same-origin allow-scripts allow-forms` — tighten per host |
| CSP | No WASM in MVP unless added later |

## Transparency and auditability

| Feature | Description |
|---------|-------------|
| Golden master tests | Fixed inputs (e.g. 100k, 300k, 1.2M AMD) |
| Applied rules display | Bands and formulas shown |
| Config versioning | Schema/version in config |
| Debug log | Optional step logging |

## Non-goals (MVP)

- Multi-country
- Employer-side payroll accounting
- Contractor / self-employed model
- Years before 2026 (except comparison baselines)
- Live API to tax authority
