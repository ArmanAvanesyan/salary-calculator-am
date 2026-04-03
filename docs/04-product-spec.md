# Salary Calculator — Product Specification (Armenia 2026 MVP)

## 1. Overview
A web‑based widget that computes net salary from gross (and vice versa) for Armenian employees under the **2026 tax and deduction rules**, as documented by How2B. It is embeddable as a Web Component, iframe, React component, or progressive enhancement script.

## 2. Core Features (MVP)

### 2.1 Calculation Modes
- **Gross → Net** – user enters gross monthly salary, system displays net.
- **Net → Gross** – user enters desired net, system computes required gross (iterative solver).

### 2.2 Input Fields
| Field                     | Type        | Required | Notes |
|---------------------------|-------------|----------|-------|
| Salary amount             | number (AMD)| Yes      | Gross or net depending on mode |
| Calculation direction     | toggle      | Yes      | Gross→Net / Net→Gross |
| Year                      | select      | Yes      | Default 2026, locked to ≥2026 |
| Month                     | select      | No       | For future eligibility rules |
| Birth year                | number      | No       | Used for pension participation (≥1974 = mandatory) |
| Pension participation     | select      | No       | Auto (from birth year), Mandatory, Voluntary, None |
| IT‑certified employer     | checkbox    | No       | (Reserved for future) |
| Micro‑entrepreneur        | checkbox    | No       | Disables most deductions |
| R&D incentive             | checkbox    | No       | Changes income tax to 10% |
| Stamp duty paid by        | select      | No       | Employee (deduct) or Employer (no deduction) |
| Additional income         | number fields| No      | Bonus, vacation pay, final settlement |

### 2.3 Output Display
- **Net salary** (or gross, if in reverse mode) – prominently displayed.
- **Deduction breakdown** – expandable section showing:
  - Income tax (amount + applied rate)
  - Pension / social payment (amount + formula description)
  - Stamp duty (amount + band info)
  - Health insurance (amount + band info)
- **Annualised view** – toggle to show yearly equivalents (multiply monthly by 12).
- **Scenario comparison** – optional side‑by‑side comparison of two different gross salaries.

### 2.4 User Experience
- **Real‑time update** – results refresh on every input change (debounced 300ms).
- **Mobile‑first responsive** – works on screens ≥320px.
- **Accessibility** – full keyboard navigation, ARIA labels, screen‑reader announcements.
- **Error handling** – clear validation messages (e.g., “Gross salary cannot be negative”).
- **Loading state** – spinner when config is being fetched (if remote config used).

### 2.5 Visual design (host UI)
For **full-page or app-integrated** experiences (scenario forms, headers, navigation around the widget), **page chrome and inputs** should follow the **HRM UI Library** ([`08-design-system-hrm.md`](08-design-system-hrm.md)): shared typography, spacing, and React components where the host stack is React. The **calculator output** behaviour (prominent total, expandable deduction breakdown, annual toggle, comparison) is unchanged; only the **surrounding** UI is standardised. The **`<salary-calculator>`** surface inside Shadow DOM is themed via CSS custom properties so it can align with the same system without importing HRM into the package ([Decision 8](06-technical-decision-log.md), [Decision 11](06-technical-decision-log.md)).

## 3. Non‑Goals (Out of MVP Scope)
- Multi‑country support (Armenia only).
- Employer‑side contributions (e.g., employer health insurance portion).
- Contractor / self‑employed tax models.
- Historical years before 2026 (except for baseline comparison).
- Full payroll system (multiple jobs, cumulative annual adjustments).
- Real‑time API to tax authorities.
- Visual charts / graphs (future).

## 4. Embedding Options (Same as Architecture doc)

| Method          | When to use                                      |
|-----------------|--------------------------------------------------|
| Web Component   | Default – framework‑agnostic, style encapsulation |
| Iframe          | Maximum security (third‑party sites)             |
| React           | For React applications (thin wrapper)            |
| SSR enhancement | SEO‑critical pages with static fallback          |

## 5. Transparency Requirements
Every output must clearly state:
- Which deduction bands / formulas were applied.
- Which regime flags were active (e.g., “R&D incentive applied → income tax 10%”).
- If any assumption was made (e.g., “Non‑resident treated as resident for MVP”).

## 6. Performance Targets
- First interactive time < 500 ms (emulated Moto G4, slow 3G).
- Bundle size: core < 20 KB gzipped; web component < 50 KB gzipped.
- Calculation time < 10 ms for forward, < 100 ms for reverse (iterations).

## 7. Testing & Acceptance Criteria
- All golden master test cases (100k, 300k, 1.2M AMD) must match expected outputs.
- Reverse calculation must return to original gross within ±1 AMD.
- E2E tests pass in Chrome, Firefox, Safari (latest two versions).
- No runtime errors with any valid config.
- Accessibility audit passes (axe‑core).

## 8. Future Extensibility (Post‑MVP)
- Multi‑country rule packs.
- Historical year selection (2023–2025).
- Employer contributions (social security, health employer share).
- Graphical comparison tools.
- Batch calculation (CSV upload).