import { ValidationError, type CalculatorConfig, type HealthInsuranceBand, type StampDutyBand, type ValidationIssue } from "./types";

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? U[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

const DEFAULT_CONFIG: CalculatorConfig = {
  taxYear: 2026,
  incomeTaxRate: 0.2,
  rAndDRate: 0.1,
  pension: {
    thresholdLow: 500_000,
    rateLow: 0.05,
    thresholdHigh: 1_125_000,
    rateHigh: 0.1,
    offset: 25_000,
    cap: 87_500,
    minimumBase: 75_000
  },
  stampDuty: {
    bands: [
      { max: 1_000_000, amount: 1_000 },
      { max: null, amount: 15_000 }
    ]
  },
  healthInsurance: {
    enabled: true,
    basePremium: 10_800,
    bands: [
      { max: 200_000, employeePay: 0 },
      { max: 500_000, employeePay: 300 },
      { max: 1_000_000, employeePay: 3_300 },
      { max: null, employeePay: 10_800 }
    ]
  }
};

const topLevelKeys = new Set<keyof CalculatorConfig>([
  "taxYear",
  "incomeTaxRate",
  "rAndDRate",
  "pension",
  "stampDuty",
  "healthInsurance"
]);

function ensureObject(value: unknown, path: string, issues: ValidationIssue[]): Record<string, unknown> | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    issues.push({ path, message: "must be an object" });
    return undefined;
  }
  return value as Record<string, unknown>;
}

function ensureNumber(value: unknown, path: string, issues: ValidationIssue[], minimum?: number, maximum?: number): number | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== "number" || Number.isNaN(value)) {
    issues.push({ path, message: "must be a number" });
    return undefined;
  }
  if (minimum !== undefined && value < minimum) {
    issues.push({ path, message: `must be >= ${minimum}` });
  }
  if (maximum !== undefined && value > maximum) {
    issues.push({ path, message: `must be <= ${maximum}` });
  }
  return value;
}

function ensureBoolean(value: unknown, path: string, issues: ValidationIssue[]): boolean | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== "boolean") {
    issues.push({ path, message: "must be a boolean" });
    return undefined;
  }
  return value;
}

function validateBands<T extends StampDutyBand | HealthInsuranceBand>(
  value: unknown,
  path: string,
  issues: ValidationIssue[],
  itemValidator: (band: Record<string, unknown>, itemPath: string, itemIssues: ValidationIssue[]) => T | undefined
): T[] | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (!Array.isArray(value)) {
    issues.push({ path, message: "must be an array" });
    return undefined;
  }
  return value
    .map((band, index) => {
      if (!band || typeof band !== "object" || Array.isArray(band)) {
        issues.push({ path: `${path}[${index}]`, message: "must be an object" });
        return undefined;
      }
      return itemValidator(band as Record<string, unknown>, `${path}[${index}]`, issues);
    })
    .filter((band): band is T => Boolean(band));
}

function validateStampBand(band: Record<string, unknown>, path: string, issues: ValidationIssue[]): StampDutyBand | undefined {
  const allowedKeys = new Set(["max", "amount"]);
  for (const key of Object.keys(band)) {
    if (!allowedKeys.has(key)) {
      issues.push({ path: `${path}.${key}`, message: "is not allowed" });
    }
  }
  const max = band.max === null ? null : ensureNumber(band.max, `${path}.max`, issues, 0);
  const amount = ensureNumber(band.amount, `${path}.amount`, issues, 0);
  if (amount === undefined || (band.max !== null && max === undefined)) {
    return undefined;
  }
  return {
    max: max ?? null,
    amount
  };
}

function validateHealthBand(band: Record<string, unknown>, path: string, issues: ValidationIssue[]): HealthInsuranceBand | undefined {
  const allowedKeys = new Set(["max", "employeePay"]);
  for (const key of Object.keys(band)) {
    if (!allowedKeys.has(key)) {
      issues.push({ path: `${path}.${key}`, message: "is not allowed" });
    }
  }
  const max = band.max === null ? null : ensureNumber(band.max, `${path}.max`, issues, 0);
  const employeePay = ensureNumber(band.employeePay, `${path}.employeePay`, issues, 0);
  if (employeePay === undefined || (band.max !== null && max === undefined)) {
    return undefined;
  }
  return {
    max: max ?? null,
    employeePay
  };
}

export function getDefaultConfig(): CalculatorConfig {
  return structuredClone(DEFAULT_CONFIG);
}

export function resolveCalculatorConfig(overrides: DeepPartial<CalculatorConfig> = {}): CalculatorConfig {
  const issues: ValidationIssue[] = [];

  for (const key of Object.keys(overrides)) {
    if (!topLevelKeys.has(key as keyof CalculatorConfig)) {
      issues.push({ path: key, message: "is not allowed" });
    }
  }

  const pensionOverride = ensureObject(overrides.pension, "pension", issues);
  const stampDutyOverride = ensureObject(overrides.stampDuty, "stampDuty", issues);
  const healthOverride = ensureObject(overrides.healthInsurance, "healthInsurance", issues);

  if (pensionOverride) {
    const allowedKeys = new Set(["thresholdLow", "rateLow", "thresholdHigh", "rateHigh", "offset", "cap", "minimumBase"]);
    for (const key of Object.keys(pensionOverride)) {
      if (!allowedKeys.has(key)) {
        issues.push({ path: `pension.${key}`, message: "is not allowed" });
      }
    }
  }

  if (stampDutyOverride) {
    const allowedKeys = new Set(["bands"]);
    for (const key of Object.keys(stampDutyOverride)) {
      if (!allowedKeys.has(key)) {
        issues.push({ path: `stampDuty.${key}`, message: "is not allowed" });
      }
    }
  }

  if (healthOverride) {
    const allowedKeys = new Set(["enabled", "basePremium", "bands"]);
    for (const key of Object.keys(healthOverride)) {
      if (!allowedKeys.has(key)) {
        issues.push({ path: `healthInsurance.${key}`, message: "is not allowed" });
      }
    }
  }

  const config: CalculatorConfig = {
    taxYear: ensureNumber(overrides.taxYear, "taxYear", issues, 2026) ?? DEFAULT_CONFIG.taxYear,
    incomeTaxRate: ensureNumber(overrides.incomeTaxRate, "incomeTaxRate", issues, 0, 1) ?? DEFAULT_CONFIG.incomeTaxRate,
    rAndDRate: ensureNumber(overrides.rAndDRate, "rAndDRate", issues, 0, 1) ?? DEFAULT_CONFIG.rAndDRate,
    pension: {
      thresholdLow:
        ensureNumber(pensionOverride?.thresholdLow, "pension.thresholdLow", issues, 0) ?? DEFAULT_CONFIG.pension.thresholdLow,
      rateLow: ensureNumber(pensionOverride?.rateLow, "pension.rateLow", issues, 0, 1) ?? DEFAULT_CONFIG.pension.rateLow,
      thresholdHigh:
        ensureNumber(pensionOverride?.thresholdHigh, "pension.thresholdHigh", issues, 0) ?? DEFAULT_CONFIG.pension.thresholdHigh,
      rateHigh: ensureNumber(pensionOverride?.rateHigh, "pension.rateHigh", issues, 0, 1) ?? DEFAULT_CONFIG.pension.rateHigh,
      offset: ensureNumber(pensionOverride?.offset, "pension.offset", issues, 0) ?? DEFAULT_CONFIG.pension.offset,
      cap: ensureNumber(pensionOverride?.cap, "pension.cap", issues, 0) ?? DEFAULT_CONFIG.pension.cap,
      minimumBase: ensureNumber(pensionOverride?.minimumBase, "pension.minimumBase", issues, 0) ?? DEFAULT_CONFIG.pension.minimumBase
    },
    stampDuty: {
      bands:
        validateBands(stampDutyOverride?.bands, "stampDuty.bands", issues, validateStampBand) ?? DEFAULT_CONFIG.stampDuty.bands
    },
    healthInsurance: {
      enabled: ensureBoolean(healthOverride?.enabled, "healthInsurance.enabled", issues) ?? DEFAULT_CONFIG.healthInsurance.enabled,
      basePremium:
        ensureNumber(healthOverride?.basePremium, "healthInsurance.basePremium", issues, 0) ??
        DEFAULT_CONFIG.healthInsurance.basePremium,
      bands:
        validateBands(healthOverride?.bands, "healthInsurance.bands", issues, validateHealthBand) ??
        DEFAULT_CONFIG.healthInsurance.bands
    }
  };

  if (issues.length > 0) {
    throw new ValidationError(issues);
  }

  return config;
}
