# Use cases — Salary Calculator AM

## Employee (end user)

- Calculate net from gross monthly salary.
- Compute gross needed for a target net.
- Compare take-home for two salaries.
- See health co-pay change when salary changes.
- Toggle annual vs monthly view.
- See which deduction band applies.
- Share breakdown with HR or accountant.

## HR / payroll administrator

- Verify net for a new hire under current rules.
- Model salary increase impact on deductions.
- Configure pension participation from birth year.
- Set stamp duty payer (employee vs employer) by employee type.
- Pre-fill widget from internal systems.
- Validate against golden master outputs.

## Frontend developer (integrator)

- Embed in an internal portal quickly.
- Override labels and theme (colors, typography).
- Subscribe to calculation events for analytics.
- Lazy-load the widget on scroll.
- Switch Web Component vs iframe without changing core logic.
- Automate tests against golden outputs.

## Product manager

- A/B test UI variants (detailed vs simple).
- Track aggregate usage patterns (privacy-compliant).
- Localize (e.g. Armenian, Russian).
- Add contextual CTAs (e.g. “Contact HR”).

## Compliance officer

- Confirm salary data stays in the browser (when designed that way).
- Enforce iframe sandbox policy for third-party embeds.
- Review config schema changes before rollout.

## QA engineer

- E2E across Web Component, iframe, and React.
- Edge cases: zero, negative, very high salaries (>10M AMD).
- Accessibility (screen reader, keyboard).
- Compare outputs to How2B 2026 examples.

## DevOps / release manager

- Ship new rule config without full widget redeploy (when remote config is used).
- Roll back config versions.
- Monitor bundle size in CI.
- Generate or publish TypeScript types for public APIs.
