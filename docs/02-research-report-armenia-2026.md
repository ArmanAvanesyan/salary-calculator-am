# Inventory and Analysis of Salary Calculators Across Ameriabank, ABCfinance, Numbeo, iCalculator, How2B, IMPRESS, Hashvark, and ARMAA

## Executive summary

This report inventories and analyzes salary/tax/net-pay calculators across eight user-approved sources: **ameriabank.am**, **abcfinance.am**, **numbeo.com**, **icalculator.com**, plus the newly added sources **how2b.am**, **impress.am**, **hashvark.am**, and **armaa.am**. citeturn31search1turn12view0turn21view0turn17view0turn39view0turn39view1turn39view2turn39view3

The most consequential new evidence (for the current date context in 2026) comes from **entity["organization","How2B","armenian media platform"]**, which documents a **2026 Armenia payroll deduction structure change** effective January 1, 2026, driven by (a) introducing comprehensive health insurance contributions and (b) revising stamp duty rates. citeturn39view0 In contrast, earlier Armenia-focused materials (notably **entity["organization","Ameriabank","bank in armenia"]**’s educational blog post) describe the pre-2026 stamp duty bands and do not cover the 2026 health insurance deduction, making them potentially outdated for 2026 calculations unless their embedded calculators have been updated beyond what is visible in this environment. citeturn7view0turn8view0

Across the eight sources:

- **How2B (2026)** provides explicit formulas and thresholds for income tax, pension/social payment, revised stamp duty, and the health insurance premium, including banded employee co-pay logic. citeturn39view0  
- **entity["company","IMPRESS","armenian calculator site"]** provides a salary calculator UI that explicitly includes “insurance premium,” year selection through **2026**, and line items (salary, bonuses, vacation pay, final settlement), but does not expose calculation formulas in the accessible text. citeturn39view1  
- **entity["organization","ARMAA","armenian association website"]** exposes a rich input form for salary type, year/month, IT-certified employer flag, micro-entrepreneur regime flag, stamp-duty payer choice, and pension participation options; its visible outputs are income tax, social payment, and stamp duty (health insurance is not visible in the accessible text). citeturn39view3turn40view0  
- **entity["organization","ABCfinance","financial education portal armenia"]** provides a guided salary calculator with pension cohort and IT certificate toggles, supporting gross↔net conversion, but does not disclose numeric formulas in the accessible page text. citeturn12view0  
- **entity["organization","Numbeo","cost of living database"]** and **entity["organization","iCalculator","tax and salary calculators"]** are broad, multi-country tax/salary tools; both expose pay-period and residency-oriented UI concepts, but neither (in the accessible pages examined) expresses Armenia 2026 health insurance mechanics as described by How2B. citeturn1view2turn21view0turn17view0turn33view0  
- **entity["organization","Hashvark.am","armenian calculator site"]** is a JavaScript app that is not accessible for detailed field/formula extraction in this environment. citeturn39view2

The scenario testing section provides computed outputs where formulas are explicitly available (notably How2B’s 2026 model, plus Ameriabank’s pre-2026 model from its blog) and clearly labels “N/A” where a site’s calculator logic could not be extracted or executed here. citeturn39view0turn7view0turn39view2

## Calculator inventory and UI field mapping

### How2B salary calculator 2026

How2B’s article describes an “updated calculator” for 2026 that (by description) supports **net↔gross** conversion and shows line items: income tax, social payment, and stamp duty, and (for 2026) health insurance payment. citeturn39view0 The calculator itself appears embedded via an iframe (“powered by Advanced iFrame”), so the key value for reverse engineering is the article’s explicit textual specification of deductions. citeturn39view0

Notable explicit UI/behavior claims in the article:

- Enter net salary to get registered (gross) salary “and vice versa,” with itemized deductions. citeturn39view0  
- The calculator is “updated according to legislation effective after 1 Jan 2026.” citeturn39view0  
- It says 2026 net salary equals gross minus income tax, social payment, stamp duty, and monthly health insurance payment. citeturn39view0  

### IMPRESS wage calculator

IMPRESS exposes a compact UI description with:

- Two modes: **Net→Gross** and **Gross→Net**. citeturn39view1  
- Year selector including **2014–2026**. citeturn39view1  
- Explicit columns for: gross, income tax, social payment, stamp duty, insurance premium, net. citeturn39view1  
- Components included in “total”: salary, bonus, vacation pay, final settlement. citeturn39view1  
- A stamp-duty toggle (“does not pay / pays”). citeturn39view1  
- Two quoted constraints related to health insurance premium payer thresholds, referencing gross and net “sum of incomes” conditions tied to 2025 Nov or 2026 months. citeturn39view1  

### ARMAA salary calculator

ARMAA provides a detailed parameterized Armenia salary calculator form:

- Salary type: “cash” vs “accrual” (Առձեռն vs Հաշվարկային). citeturn39view3  
- Calculation year 2018–2026 and month selection. citeturn39view3  
- Flags:
  - employee of an IT-certified employer, citeturn39view3  
  - employee in micro-entrepreneurship regime, citeturn39view3  
  - stamp duty payer (from employee salary vs employer funds), citeturn39view3  
  - birth year cohort (≤1974 vs ≥1974-01-01), citeturn39view3  
  - optional participation in funded/voluntary pension components. citeturn39view3  
- Visible outputs: income tax, social payment, stamp duty. citeturn39view3  
- No visible “insurance premium” field in accessible text. citeturn40view0turn39view3  

### Hashvark.am

Hashvark.am returns only “You need to enable JavaScript to run this app,” preventing field and formula extraction in this environment. citeturn39view2

### Ameriabank salary calculator and blog explanation

Ameriabank hosts a salary calculator page, but in this environment it renders without visible calculator fields, and the page content is dominated by site navigation with JavaScript-dependent elements. citeturn8view0turn31search1

Ameriabank’s blog article provides the clearest pre-2026 Armenia deduction explanation:

- Income tax: 20% flat (described as in effect since 2023). citeturn7view0  
- Social payment: funded pension contribution concept; state adds up to 25,000 AMD. citeturn7view0  
- Stamp duty: a multi-band schedule (1500/3000/5500/8500/15000 depending on gross salary bands). citeturn7view0  
- Example gross 500,000 → net 369,500 with itemized deductions. citeturn7view0  
- It explicitly recommends using the salary calculator by entering gross or net and seeing deductions. citeturn7view0  

### ABCfinance salary calculator

ABCfinance provides a multi-step Armenia salary calculator UI:

- Gross (“registered salary”) and net salary fields. citeturn12view0  
- Pension participation question with cohort options (born before 1974; 1974–1995; 1995+; not participating). citeturn12view0  
- IT-sector certificate yes/no toggle. citeturn12view0  
- Explicit gross→net and net→gross modes. citeturn12view0  

### Numbeo and iCalculator

Numbeo’s international salary calculator claims global coverage and inclusion of income taxes, social/pension contributions, health insurance deductions, and sometimes mandatory bonuses/allowances. citeturn1view2 For Armenia specifically, the country page in accessible text shows only gross salary and pay period selection without exposing rates. citeturn21view0

iCalculator’s Armenia calculators expose resident/non-resident toggles and advanced demographic/work-pattern inputs. citeturn17view0 iCalculator’s Armenia tax tables (2023) show 20% flat income tax and pension contribution rates/thresholds, but do not mention 2026 health insurance. citeturn33view0

image_group{"layout":"carousel","aspect_ratio":"16:9","query":["site:how2b.am աշխատավարձի հաշվիչ 2026 screenshot","site:impress.am աշխատավարձի հաշվարկ wage_new screenshot","site:armaa.am salary calculator screenshot","site:abcfinance.am աշխատավարձի հաշվիչ salarycalc screenshot"],"num_per_query":1}

## Formula extraction and inferred logic by site

### How2B explicit 2026 payroll model for Armenia

How2B explicitly states that, for 2026 net salary, you subtract from registered (gross) salary: income tax, social (pension) payment, stamp duty, and the monthly comprehensive health insurance payment. citeturn39view0

From the article, the **explicit 2026 components** are:

**Income tax (PIT)**
- Standard rate: **20%** of gross salary. citeturn39view0  
- Preferential rate: **10%** for employees covered by a scientific R&D / experimental development tax incentive. citeturn39view0  

**Mandatory funded pension / social payment**
- Mandatory participation for those born in 1974 or later; voluntary for those born before 1974. citeturn39view0  
- Contribution base: calculated on monthly income **up to 1,125,000 AMD**. citeturn39view0  
- Rates:
  - if gross ≤ 500,000: **5%** of gross, citeturn39view0  
  - if gross > 500,000: **10% of salary − 25,000 AMD**, citeturn39view0  
  - if gross > 1,125,000: fixed **87,500 AMD** (i.e., 1,125,000×10% − 25,000). citeturn39view0  

**Stamp duty (Zinծառայողների ապահովագրության հիմնադրամ)**
- From 1 Jan 2026:
  - up to 1,000,000 base: **1,000 AMD**
  - 1,000,001+ base: **15,000 AMD** citeturn39view0  

**Comprehensive health insurance**
- System in force from 1 Jan 2026; applies to employees with salary **≥ 200,000 AMD** (as stated). citeturn39view0  
- Monthly premium: **10,800 AMD** (annual 129,600). citeturn39view0  
- Net employee-paid amount depends on salary band (How2B describes offsets via stamp duty reduction and state subsidy):
  - ≤ 200,000: not participating → employee pays 0, citeturn39view0  
  - 200,001–500,000: employee pays **300 AMD**, citeturn39view0  
  - 500,001–1,000,000: employee pays **3,300 AMD**, citeturn39view0  
  - ≥ 1,000,001: employee pays full **10,800 AMD** (stamp duty does not decrease and remains 15,000). citeturn39view0  

These statements are sufficient to fully specify a 2026 gross→net model for standard employees (resident status is not discussed). citeturn39view0

### Ameriabank explicit pre-2026 deduction model

Ameriabank’s blog describes a pre-2026 framework:

- Flat **20%** income tax (since 2023). citeturn7view0  
- Pension “social payment” as funded pension contribution; the state adds up to 25,000 AMD. citeturn7view0  
- A **multi-band** stamp duty schedule (1500/3000/5500/8500/15000 by gross salary bands). citeturn7view0  

It does not mention the 2026 health insurance deduction described by How2B, implying the blog is either pre-reform or incomplete for 2026 purposes. citeturn7view0turn39view0

### IMPRESS, ARMAA, ABCfinance, Hashvark, Numbeo, iCalculator

- IMPRESS exposes explicit line items including “insurance premium” and year selection through 2026, but does not provide rate tables/formulas in accessible text. citeturn39view1  
- ARMAA exposes extensive regime flags (IT-certified employer, micro-entrepreneurship, stamp duty payer source, pension participation), but visible outputs do not include health insurance premium in accessible text. citeturn39view3turn40view0  
- ABCfinance exposes pension cohort and IT-certificate flags, but no numeric formulas in accessible text. citeturn12view0  
- Hashvark is not analyzable here due to JavaScript-only rendering. citeturn39view2  
- Numbeo and iCalculator provide general tax/salary calculators but Armenia-specific 2026 health insurance mechanics are not visible in the pages examined. citeturn1view2turn33view0turn21view0  

## Scenario testing and cross-site results

### Test scenarios

All salary values are monthly gross amounts in AMD unless noted. These scenarios are designed to stress the key 2026 thresholds described by How2B (200,000 for health insurance inclusion; 500,000 for pension formula transition; 1,000,000 and 1,000,001 for stamp/insurance; 1,125,000 for pension cap). citeturn39view0

| Scenario | Gross (AMD/month) | Intent |
|---|---:|---|
| Low employee | 100,000 | Below health-insurance inclusion; low-band pension; stamp duty low citeturn39view0 |
| Median employee | 300,000 | Health-insurance payer with minimal employee co-pay; 5% pension; stamp duty low citeturn39view0 |
| High employee | 1,200,000 | Above 1,125,000 pension cap; highest stamp band; full insurance payment citeturn39view0 |
| Part-time employee | 150,000 | Below health-insurance inclusion; tests “small” payroll case citeturn39view0 |
| Contractor/self-employed | 500,000 | Non-payroll regime; expected to be unsupported or require alternate tax model (not explicitly covered by sources here) citeturn39view0turn12view0turn1view2 |
| Expat/non-resident employee | 800,000 | Residency-sensitive case (only some tools expose residency); How2B does not specify non-resident treatment citeturn39view0turn17view0 |

### Computed 2026 results from explicit How2B rules

The table below is computed strictly from How2B’s explicit 2026 rate and threshold descriptions (standard 20% income tax; mandatory pension participation assumed; stamp duty and health insurance as described). citeturn39view0

| Scenario | Income tax | Social payment | Stamp duty | Health insurance | Net pay |
|---|---:|---:|---:|---:|---:|
| Low employee (100,000) | 20,000 | 5,000 | 1,000 | 0 | 74,000 |
| Median employee (300,000) | 60,000 | 15,000 | 1,000 | 300 | 223,700 |
| High employee (1,200,000) | 240,000 | 87,500 | 15,000 | 10,800 | 846,700 |
| Part-time employee (150,000) | 30,000 | 7,500 | 1,000 | 0 | 111,500 |
| Contractor/self-employed (500,000) | N/A | N/A | N/A | N/A | N/A |
| Expat/non-resident employee (800,000) | 160,000 | 55,000 | 1,000 | 3,300 | 580,700 |

Interpretation notes:
- The pension/social formula changes above 500,000 (10%−25,000), yielding 55,000 at 800,000 and capping at 87,500 above 1,125,000. citeturn39view0  
- The stamp duty collapses to a two-level system (1,000 or 15,000) in 2026. citeturn39view0  
- The employee-paid health insurance amount is a banded co-pay (0 / 300 / 3,300 / 10,800) per the described offsets. citeturn39view0  

### Baseline pre-2026 model from Ameriabank’s blog for comparison

To document discrepancies across sources and versions, the table below applies the **Ameriabank blog** components (20% income tax, 5% pension inferred from its worked example, multi-band stamp duty, no health insurance) to the same gross amounts. This is not claimed to be valid for 2026; it is included to show how outputs shift under the 2026 changes described by How2B. citeturn7view0turn39view0

| Scenario | Income tax | Social payment | Stamp duty | Health insurance | Net pay |
|---|---:|---:|---:|---:|---:|
| Low employee (100,000) | 20,000 | 5,000 | 1,500 | 0 | 73,500 |
| Median employee (300,000) | 60,000 | 15,000 | 5,500 | 0 | 219,500 |
| High employee (1,200,000) | 240,000 | 25,000 | 15,000 | 0 | 920,000 |
| Part-time employee (150,000) | 30,000 | 7,500 | 3,000 | 0 | 109,500 |
| Contractor/self-employed (500,000) | N/A | N/A | N/A | N/A | N/A |
| Expat/non-resident employee (800,000) | 160,000 | 25,000 | 8,500 | 0 | 606,500 |

This highlights why 2026-aware calculators must model the updated pension formula, new stamp duty, and health insurance mechanics to avoid large net-pay errors—especially for high earners where pension increases and insurance becomes fully additive. citeturn39view0turn7view0

### Per-site results availability and what can be asserted

Because multiple tools are JavaScript-driven or do not expose their calculation logic in accessible text, the following matrix summarizes whether this report can provide (a) explicit formulas and (b) numeric outputs for the six scenarios from each site, using only information available from that domain in this environment.

| Site | Explicit 2026 formula text available | Calculator UI fields visible | Scenario outputs provided here |
|---|---|---|---|
| How2B | Yes (full 2026 deduction description) citeturn39view0 | Partial (iframe-based; behavior described in text) citeturn39view0 | Yes (computed from How2B rules) citeturn39view0 |
| IMPRESS | Partial (UI line items; year selection; insurance constraints) citeturn39view1 | Yes (in text) citeturn39view1 | Not directly (formulas not visible) citeturn39view1 |
| ARMAA | No visible rates; strong regime flags citeturn39view3 | Yes (in text) citeturn39view3 | Not directly (rates not visible; insurance not visible) citeturn39view3turn40view0 |
| Hashvark | No (JS-only) citeturn39view2 | No (JS-only) citeturn39view2 | No citeturn39view2 |
| Ameriabank | Pre-2026 explanation available citeturn7view0 | No (calculator UI not visible here) citeturn8view0 | Yes (pre-2026 comparison only; computed from blog) citeturn7view0 |
| ABCfinance | No rates visible citeturn12view0 | Yes citeturn12view0 | No citeturn12view0 |
| Numbeo | No Armenia rates visible citeturn21view0 | Partial for Armenia (gross + period) citeturn21view0 | No citeturn21view0 |
| iCalculator | Rates visible for 2023 tables; examples for 2025 citeturn33view0turn19view0 | Yes (advanced inputs) citeturn17view0 | Not for 2026 Armenia model (no insurance mechanics visible) citeturn33view0turn17view0 |

## Limitations, edge cases, and discrepancies between sites

### Version drift and 2026 structural change

How2B explicitly documents that the deduction structure changes as of Jan 1, 2026 due to comprehensive health insurance and revised stamp duty rates. citeturn39view0 Any calculator that does not include health insurance (or does not implement the revised stamp duty schedule and pension formula) will materially diverge from the 2026 model—especially in middle bands where employee health premium is only 300 or 3,300 AMD, and high bands where it becomes a full 10,800 AMD additive. citeturn39view0

### Pension calculation edge cases

How2B’s pension/social payment formula is explicitly piecewise with:
- a discontinuity risk at 500,000 if implemented incorrectly (should be continuous: 5%×500k = 25,000 equals 10%×500k − 25,000 = 25,000), citeturn39view0  
- a hard cap at 87,500 at gross > 1,125,000, with the cap grounded in that threshold. citeturn39view0  

ARMAA and ABCfinance provide cohort-based pension participation toggles, which implies their engines may need to switch pension on/off and/or apply different rules depending on birth year and voluntary participation. citeturn39view3turn12view0

### Stamp duty payer attribution

ARMAA exposes a choice of whether stamp duty is paid from employee salary or employer funds. citeturn39view3 This can change “net pay” as experienced by the employee without changing the statutory amount owed system-wide, and it highlights the need for calculators to model both “employee take-home” and “statutory total obligation” separately.

### Health insurance premium eligibility complexity

IMPRESS includes explicit warnings that the insurance premium payer’s gross or net “sum of incomes” can be below certain thresholds only if prior-month incomes met higher thresholds (Nov 2025 or any month in 2026). citeturn39view1 This suggests eligibility may not be computed purely from a single month’s salary and may require tracking historical monthly incomes—an important edge case for any 2026-compliant salary calculator.

### Contractor and self-employed regimes

None of the Armenia-focused textual specifications in the examined pages provide a complete self-employed/contractor tax model. How2B frames its calculator in terms of employee salary deductions. citeturn39view0 ARMAA and ABCfinance expose employment-regime switches (micro-entrepreneur; IT-certified employer) but not an explicit contractor model in accessible text. citeturn39view3turn12view0 Consequently, contractor scenario outputs are marked N/A rather than provide misleading payroll withholding estimates.

## Comprehensive salary calculator specification for 2026 and beyond

This specification synthesizes the strongest elements seen across the sources: gross↔net conversion (How2B, Ameriabank, ABCfinance, IMPRESS), parameterized regimes (ARMAA, ABCfinance, iCalculator), and multi-period normalization (Numbeo, iCalculator). citeturn39view0turn7view0turn12view0turn39view1turn39view3turn1view2turn17view0

### Functional requirements

A production-grade salary calculator should support:

- **Gross→net** and **net→gross** modes. citeturn39view0turn39view1turn12view0turn7view0  
- **Configurable tax year and month** (at minimum yearly; ideally monthly for rules like health insurance eligibility). citeturn39view1turn39view3  
- **Armenia 2026 deductions** for standard employees:
  - income tax (20% standard; 10% for R&D incentive workers), citeturn39view0  
  - funded pension/social payment with the explicit 2026 piecewise formula and cap, citeturn39view0  
  - stamp duty with 2026 two-level schedule, citeturn39view0  
  - comprehensive health insurance premium with banded employee co-pay rules and historical-eligibility options. citeturn39view0turn39view1  
- **Regime flags**:
  - IT-certified employer employee and micro-entrepreneur employee flags (as in ARMAA), citeturn39view3  
  - pension participation cohort (as in ABCfinance and ARMAA), citeturn12view0turn39view3  
  - stamp duty payer attribution: employee vs employer. citeturn39view3  
- **Income components**:
  - base salary plus optional additional components (bonuses, vacation pay, final settlement), at least as IMPRESS enumerates. citeturn39view1  
- **Output transparency**:
  - show each deduction line item and the basis (rate, cap, band) used. How2B explicitly emphasizes displaying income tax, social, stamp, and insurance. citeturn39view0  

### Required inputs

**Core**
- `year` and (optionally) `month` (ARMAA and IMPRESS expose both). citeturn39view3turn39view1  
- `mode`: gross_to_net | net_to_gross (How2B, IMPRESS, ABCfinance, Ameriabank conceptually). citeturn39view0turn39view1turn12view0turn7view0  
- `gross_or_net_amount` (depends on mode).
- `income_components`: salary, bonus, vacation pay, final settlement (minimum set reflecting IMPRESS). citeturn39view1  

**Armenia regime selectors**
- `birth_year_cohort`: ≤1974 vs ≥1974-01-01 (ARMAA; also aligns with How2B pension participation rule). citeturn39view3turn39view0  
- `pension_participation`: mandatory/voluntary/off (ARMAA and ABCfinance). citeturn39view3turn12view0turn39view0  
- `it_certified_employer_employee`: boolean (ARMAA). citeturn39view3  
- `micro_entrepreneur_employee`: boolean (ARMAA). citeturn39view3  
- `r_and_d_incentive_employee`: boolean (How2B describes 10% income tax rate for R&D incentive). citeturn39view0  
- `stamp_duty_paid_by`: employee | employer (ARMAA). citeturn39view3  
- `health_insurance_history`: prior months income flags if implementing the IMPRESS-style eligibility constraint (optional but recommended). citeturn39view1  

### Calculation steps and formulas

#### Normalize income

1) `GrossTotal = salary + bonus + vacation_pay + final_settlement` (component set can be extended). citeturn39view1

#### Income tax

2) `PIT = rate * GrossTotal`, where:
- `rate = 0.20` standard, citeturn39view0  
- `rate = 0.10` if R&D incentive applies. citeturn39view0  

#### Social payment (pension)

3) If pension participation applies (mandatory for born ≥1974 in How2B), compute:

- If `GrossTotal ≤ 500,000`: `Social = 0.05 * GrossTotal` citeturn39view0  
- Else if `500,000 < GrossTotal ≤ 1,125,000`: `Social = 0.10 * GrossTotal − 25,000` citeturn39view0  
- Else: `Social = 87,500` citeturn39view0  

#### Stamp duty

4) `Stamp = 1,000` if `GrossTotal ≤ 1,000,000`, else `15,000`. citeturn39view0  
If the system supports “employer pays stamp duty,” net pay may exclude `Stamp` while still reporting it as an employer-borne statutory cost. citeturn39view3  

#### Health insurance premium

5) Determine whether health insurance applies and employee co-pay:

How2B states the program applies to salaries ≥200,000 and that the base premium is 10,800 monthly, with offsets producing banded employee payments. citeturn39view0 Because IMPRESS suggests additional historical eligibility constraints, implementers should treat eligibility as a function of both current and historical income when configured. citeturn39view1

A direct “How2B 2026 employee co-pay” implementation:

- If `GrossTotal ≤ 200,000`: `InsuranceEmployee = 0` citeturn39view0  
- Else if `GrossTotal ≤ 500,000`: `InsuranceEmployee = 300` citeturn39view0  
- Else if `GrossTotal ≤ 1,000,000`: `InsuranceEmployee = 3,300` citeturn39view0  
- Else: `InsuranceEmployee = 10,800` citeturn39view0  

#### Net pay

6) `Net = GrossTotal − PIT − Social − StampEmployeePortion − InsuranceEmployee`

Where `StampEmployeePortion` is `Stamp` if paid from employee salary, otherwise 0. citeturn39view3turn39view0

### Rounding rules

- Compute using high precision; round each deduction line to whole AMD at the final step (or per local payroll compliance).
- Ensure `Net + ΣDeductions = GrossTotal` after rounding by applying a deterministic reconciliation rule (e.g., adjust the largest deduction by the rounding remainder).

### API endpoints

A clean API surface:

- `GET /v1/regimes?country=AM&year=2026` → returns supported flags (IT-certified employer, micro-entrepreneur, stamp payer, pension participation, R&D incentive, health insurance rules). citeturn39view0turn39view3  
- `POST /v1/salary/calculate` → inputs; returns full breakdown.  
- `POST /v1/salary/reverse` → net target; returns computed gross and diagnostic info (bands selected).  
- `GET /v1/rules/am/2026` → returns the full machine-readable rule set that mirrors the explicit formulas documented by How2B. citeturn39view0  

### UX flows

Recommended UX synthesizes the best patterns observed:

- **Step-based mode selection** (gross→net vs net→gross) as in IMPRESS and ABCfinance, citeturn39view1turn12view0  
- **Year/month selection** as in ARMAA/IMPRESS, citeturn39view3turn39view1  
- **Regime flags** surfaced only when relevant (IT-certified employer, micro-entrepreneur, stamp payer, pension participation), matching ARMAA’s approach. citeturn39view3  
- **Transparency panel** that states which bands were applied (especially for 2026 health insurance/pension thresholds), aligning with How2B’s explicit effort to explain changes. citeturn39view0  

### Mermaid diagrams

Calculation flowchart:

```mermaid
flowchart TD
  A[Collect inputs: year/month, mode, income components, regime flags] --> B[Validate inputs]
  B --> C[Compute GrossTotal = sum(components)]
  C --> D[Compute PIT: 20% or 10% if R&D incentive]
  C --> E[Compute Social (pension): piecewise with caps]
  C --> F[Compute Stamp duty: 1,000 or 15,000; assign payer]
  C --> G[Compute Health insurance employee co-pay: banded + eligibility]
  D --> H[Sum deductions borne by employee]
  E --> H
  F --> H
  G --> H
  H --> I[Net = GrossTotal - EmployeeDeductions]
  I --> J[Round + reconcile]
  J --> K[Render breakdown + assumptions + band decisions]
```

API sequence diagram:

```mermaid
sequenceDiagram
  participant U as User
  participant UI as Web UI
  participant API as SalaryCalc API
  participant ENG as Rule Engine
  participant CFG as Regime Config Store

  U->>UI: Enter salary details + regime flags
  UI->>API: POST /v1/salary/calculate
  API->>CFG: Load AM rules for selected year/month
  CFG-->>API: Rule set + thresholds
  API->>ENG: Compute breakdown (PIT, social, stamp, insurance)
  ENG-->>API: Line-items + totals + applied bands
  API-->>UI: Results + metadata
  UI-->>U: Net pay + full breakdown + assumptions
```

### Sample calculation example

Using How2B’s explicit 2026 rules for a gross salary of **300,000 AMD/month** (standard 20% income tax; pension applies; 2026 stamp duty and health insurance rules apply): subtract PIT (20%), subtract social payment (5% because ≤500,000), subtract stamp duty (1,000 because ≤1,000,000), subtract health insurance employee co-pay (300 because 200,001–500,000). This yields net 223,700 AMD as shown in the scenario table. citeturn39view0