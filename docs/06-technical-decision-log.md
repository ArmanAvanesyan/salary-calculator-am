# Technical Decision Log – Salary Calculator (Armenia 2026)

## Decision 1: Language & Runtime
**Choice:** TypeScript (JavaScript) – no WASM for MVP.  
**Rationale:**  
- Simpler development and debugging.  
- Bundle size smaller (no WASM runtime overhead).  
- Performance more than sufficient (sub‑millisecond calculations).  
**Future option:** WASM for heavy batch processing or proprietary formula obfuscation.

## Decision 2: Configuration Strategy
**Choice:** Runtime JSON configuration (passed by embedder, not compiled into code).  
**Rationale:**  
- Armenia 2026 rules may change (health insurance bands, stamp duty).  
- No redeploy required for rule updates.  
- Allows A/B testing and per‑customer overrides.  
**Implementation:** JSON schema validation in core; deep merge with defaults.

## Decision 3: Embedding Priority
**Order:**  
1. Web Component (primary – native, framework‑agnostic)  
2. Iframe (secondary – maximum security, simple embedding)  
3. React wrapper (for React apps)  
4. SSR enhancement (progressive enhancement for SEO)  

**Rationale:** Web Component gives best balance of encapsulation and flexibility. Iframe used for untrusted third‑party sites. React and SSR are nice‑to‑have but not critical for MVP.

## Decision 4: Calculation Model
**Choice:** Pure deterministic functions, no side effects.  
**Rationale:**  
- Easy to test with golden masters.  
- No hidden state → reproducible results.  
- Reverse calculation uses iterative solver (because of non‑linear deductions).  

## Decision 5: Reverse Calculation (Net → Gross)
**Choice:** Iterative solver (binary search or Newton‑like adjustment).  
**Rationale:**  
- Deductions are piecewise (pension, health bands) → no closed‑form inverse.  
- Simple loop converges in < 10 iterations with tolerance 1 AMD.  
- Acceptable performance (< 100 ms).  

## Decision 6: Golden Master Testing
**Choice:** Fixed test cases from research report (100k, 300k, 1.2M AMD gross).  
**Rationale:**  
- Provides objective correctness criteria.  
- Protects against regression when rules change.  
- Can be extended with more edge cases later.  

## Decision 7: Monorepo Structure
**Choice:** pnpm workspaces + separate packages for core and adapters.  
**Rationale:**  
- Clear separation of concerns.  
- Independent versioning of adapters.  
- Shared TypeScript config and tooling.  

**Layout reference:** [project/repository-layout.md](project/repository-layout.md).  

## Decision 8: Styling & Theming
**Choice:** CSS custom properties (CSS variables) for Web Component; no Shadow DOM for iframe/SSR.  
**Rationale:**  
- Allows host page to customise colours, fonts, spacing without breaking encapsulation.  
- For iframe, theme passed via postMessage.  
- React component accepts `theme` prop.  

## Decision 9: Security Defaults (canonical)

- **Iframe:** `sandbox="allow-same-origin allow-scripts allow-forms"` — omit tokens you do not need (e.g. drop `allow-forms` if the embed has no forms). Do not add `allow-top-navigation` unless required.  
- **PostMessage:** Validate `event.origin` against an explicit allowlist.  
- **Config:** JSON Schema validation; reject unknown fields when the validator supports it.  
- **No `eval()`** — enforced by ESLint.  

Example iframe presets (not a substitute for policy): `packages/iframe-host/platform-overrides.js`.  

## Decision 10: Release & Versioning
**Choice:** [Changesets](https://github.com/changesets/changesets) + semantic versioning + GitHub Actions.  
**Rationale:**  
- Automated changelog and version PRs.  
- Reduces accidental breaking releases.  

**How it works in this repo:**  
- Workflow: [`.github/workflows/changesets.yml`](../.github/workflows/changesets.yml) on push to `main`.  
- Contributors run `pnpm changeset` locally; the Changesets GitHub Action opens/updates a “Version Packages” PR and, when appropriate, runs **`pnpm ci:publish`** (root `package.json` script → `changeset publish`) using `NPM_TOKEN` and `GITHUB_TOKEN`.  
- This is **not** a separate “publish only on git tag” flow unless you add that explicitly; versioning is **Changesets-driven** from `main`.

## Decision 11: Canonical design system for host UI
**Choice:** [People Space / HRM UI Library](https://github.com/hrmuilibrary/hrm_ui_library) (`hrm_ui_lib` on npm) as the default design system for **product-facing** calculator chrome—layout, typography, and form controls on pages that embed the widget—not for calculation logic.  
**Rationale:**  
- Aligns HR-facing surfaces with the organisation’s shared React + SCSS component library and Storybook catalog.  
- Keeps adapter packages free of payroll rules; only presentation of **host** UI is standardised.  
**Relationship to Decision 8:**  
- **Decision 8** remains the contract for **`<salary-calculator>`** inside Shadow DOM: theme via **CSS custom properties** (`--salary-*`).  
- **HRM** applies to **composition** around the widget (React apps, demo scenario panels): import HRM global styles and components where appropriate; map HRM or app tokens into `--salary-*` on the custom element when visual continuity with the host is required.  
**Authoritative doc:** [08-design-system-hrm.md](08-design-system-hrm.md).

---

## Change Log

| Date       | Decision | Change |
|------------|----------|--------|
| 2026‑04‑03 | All      | Initial decisions recorded. |
| 2026‑04‑03 | 10       | Release flow wording aligned with `changesets.yml` + `ci:publish`. |
| 2026‑04‑04 | 11       | Canonical host UI design system: HRM UI Library; link to `08-design-system-hrm.md`. |