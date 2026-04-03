export type CalculationDirection = "gross_to_net" | "net_to_gross";
export type PensionParticipation = "auto" | "mandatory" | "voluntary" | "none";
export type StampDutySource = "employee" | "employer";
export type SupportedLocale = "en" | "hy-AM";

export interface AdditionalIncomeInput {
  bonus?: number;
  vacation_pay?: number;
  final_settlement?: number;
}

export interface CalculationRequest {
  gross_salary?: number;
  net_salary?: number;
  calculation_direction: CalculationDirection;
  locale?: SupportedLocale | string;
  year?: number;
  month?: number;
  birth_year?: number | null;
  pension_participation?: PensionParticipation;
  it_certified_employer?: boolean;
  micro_entrepreneur?: boolean;
  r_and_d_incentive?: boolean;
  stamp_duty_source?: StampDutySource;
  additional_income?: AdditionalIncomeInput;
}

export interface PensionConfig {
  thresholdLow: number;
  rateLow: number;
  thresholdHigh: number;
  rateHigh: number;
  offset: number;
  cap: number;
  /** Minimum gross base for pension calculation (75,000 AMD = 15× minimum salary). If gross < minimumBase, pension is computed as if gross = minimumBase. */
  minimumBase: number;
}

export interface StampDutyBand {
  max: number | null;
  amount: number;
}

export interface StampDutyConfig {
  bands: StampDutyBand[];
}

export interface HealthInsuranceBand {
  max: number | null;
  employeePay: number;
}

export interface HealthInsuranceConfig {
  enabled: boolean;
  basePremium: number;
  bands: HealthInsuranceBand[];
}

export interface CalculatorConfig {
  taxYear: number;
  incomeTaxRate: number;
  rAndDRate: number;
  pension: PensionConfig;
  stampDuty: StampDutyConfig;
  healthInsurance: HealthInsuranceConfig;
}

export interface DeductionBreakdown {
  key: "pit" | "social" | "stamp_employee" | "health_employee";
  label: string;
  amount: number;
  rawAmount: number;
  description: string;
}

export interface WarningMessage {
  code: string;
  message: string;
}

export interface CalculationResult {
  calculation_direction: CalculationDirection;
  locale: SupportedLocale;
  gross_total: number;
  gross_salary: number;
  net_salary: number;
  deductions: DeductionBreakdown[];
  statutory_costs: {
    stamp_total: number;
    stamp_employee: number;
  };
  applied_rates: {
    income_tax_rate: number;
    pension_participation: Exclude<PensionParticipation, "auto">;
  };
  assumptions: string[];
  warnings: WarningMessage[];
  iterations?: number;
}

export interface ValidationIssue {
  path: string;
  message: string;
}

export class ValidationError extends Error {
  readonly issues: ValidationIssue[];

  constructor(issues: ValidationIssue[]) {
    super(issues.map((issue) => `${issue.path}: ${issue.message}`).join("; "));
    this.name = "ValidationError";
    this.issues = issues;
  }
}
