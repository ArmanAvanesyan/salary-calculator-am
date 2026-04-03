# Armenia Salary Calculation — Domain Specification (2026)

## Source
Based on How2B 2026 explicit payroll model (the most complete and verifiable source).  
Other sources (IMPRESS, ARMAA, ABCfinance) provide UI/regime flags but no contradicting formulas.

## Inputs

### Required
| Field                     | Type    | Description                                 |
|---------------------------|---------|---------------------------------------------|
| `gross_salary`            | number  | Monthly gross salary in AMD (if direction = gross_to_net) |
| `net_salary`              | number  | Monthly net salary in AMD (if direction = net_to_gross) |
| `calculation_direction`   | string  | `"gross_to_net"` or `"net_to_gross"`        |
| `year`                    | integer | Must be ≥ 2026 (default 2026)               |
| `month`                   | integer | 1–12 (affects health insurance eligibility logic) |

### Optional (Regime Flags)
| Field                         | Type    | Default | Description |
|-------------------------------|---------|---------|-------------|
| `birth_year`                  | integer | null    | If ≥1974 → mandatory pension participation. If <1974 → voluntary. |
| `pension_participation`       | string  | `"auto"` | `"mandatory"`, `"voluntary"`, `"none"`, or `"auto"` (derived from birth_year) |
| `it_certified_employer`       | boolean | false   | IT‑certified employer flag (future use; no direct rate change in 2026) |
| `micro_entrepreneur`          | boolean | false   | Micro‑entrepreneur regime (employee) – disables some deductions |
| `r_and_d_incentive`           | boolean | false   | If true → income tax rate = 10% instead of 20% |
| `stamp_duty_source`           | string  | `"employee"` | `"employee"` (deduct from net) or `"employer"` (no deduction) |
| `additional_income`           | object  | `{}`    | `{ bonus, vacation_pay, final_settlement }` – added to gross total |

## Calculation Order (Forward: Gross → Net)

### Step 1 – Normalise Income
```
gross_total = gross_salary + bonus + vacation_pay + final_settlement
```

### Step 2 – Income Tax (PIT)
```
if r_and_d_incentive:
    pit = gross_total * 0.10
else:
    pit = gross_total * 0.20
```

### Step 3 – Pension / Social Payment
Applies only if pension participation is active (mandatory for birth_year ≥ 1974, otherwise voluntary).
If not participating → `social = 0`.

**Minimum contribution base:** If `gross_total < 75,000 AMD` (15× the minimum salary of 5,000 AMD), pension is calculated as if `gross_total = 75,000`. This floor applies only to the pension calculation; PIT, stamp duty, and health insurance use the actual `gross_total`.

```
pension_base = max(gross_total, 75_000)

if pension_base ≤ 500_000:
    social = pension_base * 0.05
else if pension_base ≤ 1_125_000:
    social = pension_base * 0.10 - 25_000
else:
    social = 87_500
```
*Note: The formula is continuous at 500,000 (both branches give 25,000).*

### Step 4 – Stamp Duty
```
if gross_total ≤ 1_000_000:
    stamp = 1_000
else:
    stamp = 15_000
```
If `stamp_duty_source = "employer"`, then `stamp_employee = 0` (still reported as statutory cost).

**Pre-2026 stamp duty rates (reference only):** The 2026 reform unified the lower brackets to 1,000 AMD. The savings are redirected to fund the health insurance subsidy (see Step 5).

| Gross band | Old rate |
|---|---|
| ≤ 100,000 AMD | 1,500 AMD |
| 100,001–200,000 AMD | 3,000 AMD |
| 200,001–500,000 AMD | 5,500 AMD |
| 500,001–1,000,000 AMD | 8,500 AMD |
| > 1,000,000 AMD | 15,000 AMD (unchanged in 2026) |

### Step 5 – Health Insurance (2026)
Eligibility: applies to employees with gross_total ≥ 200,000 AMD.

**Boundary note:** At exactly 200,000 AMD gross, the employee is enrolled (band 1 applies, pays 0). Below 200,000 AMD, the engine skips health insurance entirely. The net deduction is 0 in both cases; the distinction only matters if enrollment status is tracked separately (e.g. for reporting).

Employee co‑pay bands (monthly):

| Gross band (AMD)       | Employee pays |
|------------------------|---------------|
| ≤ 200,000              | 0             |
| 200,001 – 500,000      | 300           |
| 500,001 – 1,000,000    | 3,300         |
| ≥ 1,000,001            | 10,800        |

*Special rule:* If prior‑month income (e.g., November 2025) was above a threshold, eligibility may persist (historical tracking is optional for MVP but required for full compliance with IMPRESS warnings).

**Government subsidy (informational — does not affect employee net calculation):** The total monthly premium is 10,800 AMD. The gap between `employeePay` and 10,800 AMD is covered by government co-payment, funded partly by the reduction in stamp duty compared to pre-2026 rates:

| Gross band | Old stamp | New stamp | Stamp saving | Gov top-up | Employee pays | Total |
|---|---|---|---|---|---|---|
| 200,001–500,000 | 5,500 | 1,000 | 4,500 | 6,000 | 300 | 10,800 |
| 500,001–1,000,000 | 8,500 | 1,000 | 7,500 | 3,000 | 3,300 | 10,800 |
| > 1,000,000 | 15,000 | 15,000 | 0 | 0 | 10,800 | 10,800 |

`basePremium` in `HealthInsuranceConfig` records the total premium (10,800 AMD) for reference. It is not used in deduction arithmetic — only `employeePay` from each band is deducted from the employee's salary.

### Step 6 – Net Salary
```
net = gross_total - pit - social - stamp_employee - health_employee
```

## Reverse Calculation (Net → Gross)

Because deductions are non‑linear (piecewise pension, health bands), a closed‑form inverse is not possible. Use **iterative solver**:

1. Start with `gross_estimate = net / (1 - 0.20 - 0.05)` (approximate max deduction rate).
2. Compute `net_calculated` using the forward formulas.
3. If `|net_calculated - target_net| < 1 AMD`, return `gross_estimate`.
4. Otherwise adjust `gross_estimate` by `(target_net - net_calculated)` and repeat (max 100 iterations).

## Edge Cases & Unsupported Scenarios

| Scenario                        | Handling |
|---------------------------------|----------|
| Gross < 0                       | Validation error |
| Gross > 10,000,000 AMD          | Allowed (no cap in law) but display warning |
| Birth year before 1974 + no voluntary pension | Social = 0 |
| Micro‑entrepreneur employee     | Only income tax applies; pension, stamp, health may be disabled (configurable) |
| Contractor / self‑employed      | **Not supported** in MVP – return error |
| Multiple jobs / income sources  | Not aggregated – separate calculation per job |
| Non‑resident employee           | Rules not specified in How2B – treat as resident for MVP, but flag as assumption |
| Health insurance history        | Not implemented in MVP; always use current month’s gross |

## Rounding Rules

- All intermediate calculations use standard IEEE 754 double precision.
- Final net and each deduction line are rounded to **nearest whole AMD** (0.5 rounds up).
- After rounding, ensure `net + sum(deductions) == gross_total` by adjusting the largest deduction by the remainder.

## Configuration Schema (Simplified)

```json
{
  "taxYear": 2026,
  "incomeTaxRate": 0.20,
  "rAndDRate": 0.10,
  "pension": {
    "thresholdLow": 500000,
    "rateLow": 0.05,
    "thresholdHigh": 1125000,
    "rateHigh": 0.10,
    "offset": 25000,
    "cap": 87500,
    "minimumBase": 75000
  },
  "stampDuty": {
    "bands": [
      { "max": 1000000, "amount": 1000 },
      { "max": null, "amount": 15000 }
    ]
  },
  "healthInsurance": {
    "enabled": true,
    "basePremium": 10800,
    "bands": [
      { "max": 200000, "employeePay": 0 },
      { "max": 500000, "employeePay": 300 },
      { "max": 1000000, "employeePay": 3300 },
      { "max": null, "employeePay": 10800 }
    ]
  }
}
```

## Golden Master Test Cases (from research report)

| Gross (AMD) | Expected Net (AMD) | Notes |
|-------------|--------------------|-------|
| 100,000     | 74,000             | No health insurance |
| 300,000     | 223,700            | Health co‑pay 300 |
| 1,200,000   | 846,700            | Full health + max pension |
| 150,000     | 111,500            | No health, low stamp |
| 800,000     | 580,700            | Health co‑pay 3,300 |
| 50,000      | 35,250             | Below minimum base: pension on 75,000 × 5% = 3,750 |

These must pass in all implementations.