# Architecture — Salary Calculator

## Overview

Single calculation engine + multiple adapters.

---

## Core Layer

@salary/core

Responsibilities:
- calculation engine
- rule execution
- config validation

API:

calculate(config, input) → result

---

## Adapters

### 1. Web Component (Primary)
<salary-calculator />

### 2. Iframe
- isolated
- postMessage communication

### 3. React Wrapper
- thin wrapper around `<salary-calculator>` (all payroll math stays in `@salary/core` via the web component)

### 4. SSR Enhancer (`@salary/ssr-enhancer`)
- static HTML fallback, then client `enhanceSalaryWidget()` upgrades markup to `<salary-calculator>`
- See [`packages/ssr-enhancer/README.md`](../packages/ssr-enhancer/README.md) and [Embedding guide § SSR](embedding-guide.md#4-ssr--progressive-enhancement) (reference app: [`apps/demo-ssr`](../apps/demo-ssr))

---

## Configuration Flow

Host → JSON config → Core engine

Supports:
- runtime updates
- remote config

---

## Data Flow

User Input → Adapter → Core → Result → UI

---

## Key Design Decisions

- No business logic in UI
- Core is pure + deterministic
- Config is source of truth