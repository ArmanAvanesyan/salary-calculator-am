# Salary Calculator — Executive Summary

## Purpose

**Product intent:** a **production-ready, embeddable salary calculator** focused on **Armenia (2026 legislation)** that:
- Converts **gross ↔ net salary**
- Provides **transparent breakdown of deductions**
- Supports **real-world payroll conditions**
- Can be embedded in **any frontend**

**Implementation status** (scaffolding vs shipped packages) is described in the repository [README.md](../README.md).

## Key Principles

- **Research-driven** — based on validated sources (How2B, IMPRESS, ARMAA, etc.)
- **Config-driven** — no hardcoding of rules
- **Transparent** — every deduction visible
- **Embeddable** — Web Component, iframe, React, SSR
- **Auditable** — deterministic, testable outputs

## Scope (MVP)

- Armenia payroll (2026)
- Employee salary only (not full accounting system)
- Monthly calculations
- Key deductions:
  - Income tax
  - Social / pension
  - Stamp duty
  - Health insurance (2026)

## Non-Goals (MVP)

- Multi-country support
- Full HR/payroll system
- Employer-side accounting logic

## Output

- Net salary
- Full deduction breakdown
- Annualized view
- Scenario comparison