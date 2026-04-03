export { calculateSalary } from "./engine";
export { getDefaultConfig, resolveCalculatorConfig } from "./config";
export { DEFAULT_LOCALE, buildPitLabel, formatAmd, getLocalizedText, resolveLocale } from "./localization";
export { ValidationError } from "./types";
export type {
  AdditionalIncomeInput,
  CalculationDirection,
  CalculationRequest,
  CalculationResult,
  CalculatorConfig,
  DeductionBreakdown,
  PensionParticipation,
  StampDutySource,
  SupportedLocale,
  ValidationIssue,
  WarningMessage
} from "./types";
