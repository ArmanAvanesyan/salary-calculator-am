import { getDefaultConfig, resolveCalculatorConfig } from "./config";
import {
  DEFAULT_LOCALE,
  buildIncomeTaxDescription,
  buildPitLabel,
  getDeductionLabel,
  getLocalizedText,
  localizedIssue,
  resolveLocale
} from "./localization";
import {
  ValidationError,
  type CalculationRequest,
  type CalculationResult,
  type CalculatorConfig,
  type DeductionBreakdown,
  type PensionParticipation,
  type SupportedLocale,
  type ValidationIssue
} from "./types";

const inputKeys = new Set([
  "gross_salary",
  "net_salary",
  "calculation_direction",
  "locale",
  "year",
  "month",
  "birth_year",
  "pension_participation",
  "it_certified_employer",
  "micro_entrepreneur",
  "r_and_d_incentive",
  "stamp_duty_source",
  "additional_income"
]);

function roundAmd(value: number): number {
  return Math.round(value);
}

function resolveParticipation(request: CalculationRequest): Exclude<PensionParticipation, "auto"> {
  const requested = request.pension_participation ?? "auto";
  if (requested !== "auto") {
    return requested;
  }
  if (typeof request.birth_year === "number") {
    return request.birth_year >= 1974 ? "mandatory" : "none";
  }
  return "mandatory";
}

function assertNeverUnknownKeys(request: CalculationRequest, issues: ValidationIssue[], locale: SupportedLocale): void {
  for (const key of Object.keys(request)) {
    if (!inputKeys.has(key)) {
      issues.push(localizedIssue(key, getLocalizedText(locale, "issueNotAllowed")));
    }
  }
}

function validateAdditionalIncome(request: CalculationRequest, issues: ValidationIssue[], locale: SupportedLocale): number {
  const additionalIncome = request.additional_income ?? {};
  const allowedKeys = new Set(["bonus", "vacation_pay", "final_settlement"]);
  for (const key of Object.keys(additionalIncome)) {
    if (!allowedKeys.has(key)) {
      issues.push(localizedIssue(`additional_income.${key}`, getLocalizedText(locale, "issueNotAllowed")));
    }
  }

  let total = 0;
  for (const [key, value] of Object.entries(additionalIncome)) {
    if (value === undefined) {
      continue;
    }
    if (typeof value !== "number" || Number.isNaN(value)) {
      issues.push(localizedIssue(`additional_income.${key}`, getLocalizedText(locale, "issueMustBeNumber")));
      continue;
    }
    total += value;
  }
  return total;
}

function validateRequest(request: CalculationRequest): {
  normalized: CalculationRequest & { locale: SupportedLocale };
  additionalIncomeTotal: number;
} {
  const locale = resolveLocale(request.locale);
  const issues: ValidationIssue[] = [];
  assertNeverUnknownKeys(request, issues, locale);

  if (request.calculation_direction !== "gross_to_net" && request.calculation_direction !== "net_to_gross") {
    issues.push(localizedIssue("calculation_direction", getLocalizedText(locale, "issueDirection")));
  }

  const year = request.year ?? 2026;
  if (!Number.isInteger(year) || year < 2026) {
    issues.push(localizedIssue("year", getLocalizedText(locale, "issueYear")));
  }

  const month = request.month ?? 1;
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    issues.push(localizedIssue("month", getLocalizedText(locale, "issueMonth")));
  }

  if (request.calculation_direction === "gross_to_net") {
    if (typeof request.gross_salary !== "number" || Number.isNaN(request.gross_salary)) {
      issues.push(localizedIssue("gross_salary", getLocalizedText(locale, "issueGrossRequired")));
    } else if (request.gross_salary < 0) {
      issues.push(localizedIssue("gross_salary", getLocalizedText(locale, "issueMinZero")));
    }
  }

  if (request.calculation_direction === "net_to_gross") {
    if (typeof request.net_salary !== "number" || Number.isNaN(request.net_salary)) {
      issues.push(localizedIssue("net_salary", getLocalizedText(locale, "issueNetRequired")));
    } else if (request.net_salary < 0) {
      issues.push(localizedIssue("net_salary", getLocalizedText(locale, "issueMinZero")));
    }
  }

  if (request.birth_year !== undefined && request.birth_year !== null) {
    if (!Number.isInteger(request.birth_year) || request.birth_year < 1900) {
      issues.push(localizedIssue("birth_year", getLocalizedText(locale, "issueBirthYear")));
    }
  }

  if (
    request.pension_participation !== undefined &&
    !["auto", "mandatory", "voluntary", "none"].includes(request.pension_participation)
  ) {
    issues.push(localizedIssue("pension_participation", getLocalizedText(locale, "issuePensionParticipation")));
  }

  if (request.stamp_duty_source !== undefined && !["employee", "employer"].includes(request.stamp_duty_source)) {
    issues.push(localizedIssue("stamp_duty_source", getLocalizedText(locale, "issueStampDutySource")));
  }

  for (const key of ["it_certified_employer", "micro_entrepreneur", "r_and_d_incentive"] as const) {
    const value = request[key];
    if (value !== undefined && typeof value !== "boolean") {
      issues.push(localizedIssue(key, getLocalizedText(locale, "issueMustBeBoolean")));
    }
  }

  const additionalIncomeTotal = validateAdditionalIncome(request, issues, locale);

  if (issues.length > 0) {
    throw new ValidationError(issues);
  }

  return {
    normalized: {
      ...request,
      locale,
      year,
      month,
      pension_participation: request.pension_participation ?? "auto",
      stamp_duty_source: request.stamp_duty_source ?? "employee",
      it_certified_employer: request.it_certified_employer ?? false,
      micro_entrepreneur: request.micro_entrepreneur ?? false,
      r_and_d_incentive: request.r_and_d_incentive ?? false,
      additional_income: request.additional_income ?? {}
    },
    additionalIncomeTotal
  };
}

function getHealthEmployeePay(grossTotal: number, config: CalculatorConfig): number {
  if (!config.healthInsurance.enabled || grossTotal < 200_000) {
    return 0;
  }

  for (const band of config.healthInsurance.bands) {
    if (band.max === null || grossTotal <= band.max) {
      return band.employeePay;
    }
  }

  return 0;
}

function getStampDuty(grossTotal: number, config: CalculatorConfig): number {
  for (const band of config.stampDuty.bands) {
    if (band.max === null || grossTotal <= band.max) {
      return band.amount;
    }
  }
  return 0;
}

function buildDescriptions(
  locale: SupportedLocale,
  grossTotal: number,
  incomeTaxRate: number,
  socialRaw: number,
  stampTotal: number,
  healthRaw: number
): Record<DeductionBreakdown["key"], string> {
  return {
    pit: buildIncomeTaxDescription(locale, incomeTaxRate, grossTotal),
    social: getLocalizedText(locale, socialRaw === 0 ? "descriptionSocialInactive" : "descriptionSocialActive"),
    stamp_employee: getLocalizedText(locale, stampTotal === 15_000 ? "descriptionStampHigh" : "descriptionStampLow"),
    health_employee: getLocalizedText(locale, healthRaw === 0 ? "descriptionHealthInactive" : "descriptionHealthActive")
  };
}

function finalizeBreakdown(
  rawLines: Array<{ key: DeductionBreakdown["key"]; label: string; rawAmount: number; description: string }>,
  grossTotal: number
) {
  const deductions = rawLines.map((line) => ({
    key: line.key,
    label: line.label,
    rawAmount: line.rawAmount,
    amount: roundAmd(line.rawAmount),
    description: line.description
  }));

  const provisionalNet = roundAmd(grossTotal - rawLines.reduce((sum, line) => sum + line.rawAmount, 0));
  const totalRounded = deductions.reduce((sum, line) => sum + line.amount, 0) + provisionalNet;
  const remainder = roundAmd(grossTotal - totalRounded);

  if (remainder !== 0 && deductions.length > 0) {
    let largest = deductions[0];
    for (const deduction of deductions) {
      if (deduction.amount > largest.amount) {
        largest = deduction;
      }
    }
    largest.amount += remainder;
  }

  return {
    deductions,
    netSalary: grossTotal - deductions.reduce((sum, line) => sum + line.amount, 0)
  };
}

function computeForward(request: CalculationRequest, config: CalculatorConfig): CalculationResult {
  const { normalized, additionalIncomeTotal } = validateRequest(request);
  const locale = normalized.locale ?? DEFAULT_LOCALE;
  const grossSalary = normalized.gross_salary ?? 0;
  const grossTotal = grossSalary + additionalIncomeTotal;
  const incomeTaxRate = normalized.r_and_d_incentive ? config.rAndDRate : config.incomeTaxRate;
  const participation = resolveParticipation(normalized);

  const warnings = [];
  const assumptions: string[] = [];
  if (grossTotal > 10_000_000) {
    warnings.push({
      code: "high_gross",
      message: getLocalizedText(locale, "warningHighGross")
    });
  }
  if (normalized.it_certified_employer) {
    assumptions.push(getLocalizedText(locale, "assumptionItEmployer"));
  }

  let socialRaw = 0;
  let stampTotal = getStampDuty(grossTotal, config);
  let healthRaw = getHealthEmployeePay(grossTotal, config);

  if (normalized.micro_entrepreneur) {
    socialRaw = 0;
    stampTotal = 0;
    healthRaw = 0;
    assumptions.push(getLocalizedText(locale, "assumptionMicroEntrepreneur"));
  } else if (participation !== "none") {
    // Apply minimum contribution base (75,000 AMD = 15× minimum salary).
    // If gross is below the floor, pension is calculated as if gross = minimumBase.
    // PIT, stamp duty, and health insurance are unaffected by this floor.
    const pensionBase = Math.max(grossTotal, config.pension.minimumBase);
    if (pensionBase <= config.pension.thresholdLow) {
      socialRaw = pensionBase * config.pension.rateLow;
    } else if (pensionBase <= config.pension.thresholdHigh) {
      socialRaw = pensionBase * config.pension.rateHigh - config.pension.offset;
    } else {
      socialRaw = config.pension.cap;
    }
  }

  const pitRaw = grossTotal * incomeTaxRate;
  const stampEmployeeRaw = normalized.stamp_duty_source === "employee" ? stampTotal : 0;
  const descriptions = buildDescriptions(locale, grossTotal, incomeTaxRate, socialRaw, stampTotal, healthRaw);
  const { deductions, netSalary } = finalizeBreakdown(
    [
      { key: "pit", label: buildPitLabel(locale, incomeTaxRate), rawAmount: pitRaw, description: descriptions.pit },
      { key: "social", label: getDeductionLabel(locale, "social"), rawAmount: socialRaw, description: descriptions.social },
      {
        key: "stamp_employee",
        label: getDeductionLabel(locale, "stamp_employee"),
        rawAmount: stampEmployeeRaw,
        description: descriptions.stamp_employee
      },
      {
        key: "health_employee",
        label: getDeductionLabel(locale, "health_employee"),
        rawAmount: healthRaw,
        description: descriptions.health_employee
      }
    ],
    grossTotal
  );

  if (normalized.stamp_duty_source === "employer" && stampTotal > 0) {
    assumptions.push(getLocalizedText(locale, "assumptionStampDutyEmployer"));
  }
  if (normalized.birth_year === undefined || normalized.birth_year === null) {
    assumptions.push(getLocalizedText(locale, "assumptionPensionDefault"));
  }
  assumptions.push(getLocalizedText(locale, "assumptionHealthHistory"));

  return {
    calculation_direction: "gross_to_net",
    locale,
    gross_total: roundAmd(grossTotal),
    gross_salary: roundAmd(grossSalary),
    net_salary: roundAmd(netSalary),
    deductions,
    statutory_costs: {
      stamp_total: roundAmd(stampTotal),
      stamp_employee: roundAmd(stampEmployeeRaw)
    },
    applied_rates: {
      income_tax_rate: incomeTaxRate,
      pension_participation: participation
    },
    assumptions,
    warnings
  };
}

function computeReverse(request: CalculationRequest, config: CalculatorConfig): CalculationResult {
  const { normalized } = validateRequest(request);
  const targetNet = normalized.net_salary ?? 0;
  const locale = normalized.locale ?? DEFAULT_LOCALE;
  let grossEstimate = targetNet / (1 - config.incomeTaxRate - config.pension.rateLow);
  let result = computeForward(
    {
      ...normalized,
      calculation_direction: "gross_to_net",
      gross_salary: grossEstimate
    },
    config
  );

  for (let iteration = 1; iteration <= 100; iteration += 1) {
    const difference = targetNet - result.net_salary;
    if (Math.abs(difference) < 1) {
      return {
        ...result,
        calculation_direction: "net_to_gross",
        locale,
        iterations: iteration,
        assumptions: [...result.assumptions, getLocalizedText(locale, "assumptionReverseSolver")]
      };
    }

    grossEstimate += difference;
    if (grossEstimate < 0) {
      grossEstimate = 0;
    }
    result = computeForward(
      {
        ...normalized,
        calculation_direction: "gross_to_net",
        gross_salary: grossEstimate
      },
      config
    );
  }

  throw new ValidationError([localizedIssue("net_salary", "reverse calculation did not converge within 100 iterations")]);
}

export function calculateSalary(request: CalculationRequest, configOverrides?: Parameters<typeof resolveCalculatorConfig>[0]): CalculationResult {
  const config = configOverrides ? resolveCalculatorConfig(configOverrides) : getDefaultConfig();
  return request.calculation_direction === "net_to_gross" ? computeReverse(request, config) : computeForward(request, config);
}
