import type { DeductionBreakdown, SupportedLocale, ValidationIssue } from "./types";

export const DEFAULT_LOCALE: SupportedLocale = "en";

const SUPPORTED_LOCALES = new Set<SupportedLocale>(["en", "hy-AM"]);

type DeductionKey = DeductionBreakdown["key"];
type MessageKey =
  | "netSalary"
  | "requiredGrossSalary"
  | "calculationError"
  | "configMustBeValidJson"
  | "provideConfig"
  | "unexpectedCalculationFailure"
  | "issueNotAllowed"
  | "issueMustBeNumber"
  | "issueDirection"
  | "issueYear"
  | "issueMonth"
  | "issueGrossRequired"
  | "issueMinZero"
  | "issueNetRequired"
  | "issueBirthYear"
  | "issuePensionParticipation"
  | "issueStampDutySource"
  | "issueMustBeBoolean"
  | "warningHighGross"
  | "assumptionItEmployer"
  | "assumptionMicroEntrepreneur"
  | "assumptionStampDutyEmployer"
  | "assumptionPensionDefault"
  | "assumptionHealthHistory"
  | "assumptionReverseSolver"
  | "descriptionSocialInactive"
  | "descriptionSocialActive"
  | "descriptionStampHigh"
  | "descriptionStampLow"
  | "descriptionHealthInactive"
  | "descriptionHealthActive";

type MessageCatalog = Record<MessageKey, string>;

const messageCatalogs: Record<SupportedLocale, MessageCatalog> = {
  en: {
    netSalary: "Net salary",
    requiredGrossSalary: "Required gross salary",
    calculationError: "Calculation error",
    configMustBeValidJson: "Config must be valid JSON.",
    provideConfig: "Provide a JSON config with calculation_direction and salary input.",
    unexpectedCalculationFailure: "Unexpected calculation failure.",
    issueNotAllowed: "is not allowed",
    issueMustBeNumber: "must be a number",
    issueDirection: "must be gross_to_net or net_to_gross",
    issueYear: "must be an integer >= 2026",
    issueMonth: "must be an integer between 1 and 12",
    issueGrossRequired: "must be provided for gross_to_net calculations",
    issueMinZero: "must be >= 0",
    issueNetRequired: "must be provided for net_to_gross calculations",
    issueBirthYear: "must be a realistic integer year",
    issuePensionParticipation: "must be auto, mandatory, voluntary, or none",
    issueStampDutySource: "must be employee or employer",
    issueMustBeBoolean: "must be a boolean",
    warningHighGross: "Gross total exceeds 10,000,000 AMD; calculation is allowed but should be reviewed.",
    assumptionItEmployer: "IT-certified employer flag captured, but it does not change 2026 deductions in MVP.",
    assumptionMicroEntrepreneur: "Micro-entrepreneur handling uses MVP simplified mode: only income tax is applied.",
    assumptionStampDutyEmployer:
      "Stamp duty is reported as a statutory employer-paid cost and is not deducted from employee net.",
    assumptionPensionDefault: "Pension participation defaults to mandatory when birth_year is not provided.",
    assumptionHealthHistory: "Health insurance history is not modeled in MVP; only the current month's gross is used.",
    assumptionReverseSolver: "Reverse calculation uses an iterative solver with < 1 AMD tolerance.",
    descriptionSocialInactive: "Pension/social payment not applied for this calculation.",
    descriptionSocialActive: "Pension/social payment per 2026 piecewise Armenia formula.",
    descriptionStampHigh: "Stamp duty in the >1,000,000 AMD band.",
    descriptionStampLow: "Stamp duty in the <=1,000,000 AMD band.",
    descriptionHealthInactive: "Health insurance co-pay not due for this income band.",
    descriptionHealthActive: "Health insurance employee co-pay based on the current-month gross band."
  },
  "hy-AM": {
    netSalary: "Զուտ աշխատավարձ",
    requiredGrossSalary: "Պահանջվող համախառն աշխատավարձ",
    calculationError: "Հաշվարկի սխալ",
    configMustBeValidJson: "Կարգավորումը պետք է լինի վավեր JSON։",
    provideConfig: "Տրամադրեք JSON կարգավորում calculation_direction-ի և աշխատավարձի մուտքով։",
    unexpectedCalculationFailure: "Հաշվարկի ընթացքում առաջացավ անսպասելի սխալ։",
    issueNotAllowed: "թույլատրելի չէ",
    issueMustBeNumber: "պետք է լինի թիվ",
    issueDirection: "պետք է լինի gross_to_net կամ net_to_gross",
    issueYear: "պետք է լինի ամբողջ թիվ >= 2026",
    issueMonth: "պետք է լինի ամբողջ թիվ 1-ից 12 միջակայքում",
    issueGrossRequired: "պետք է տրամադրվի gross_to_net հաշվարկի համար",
    issueMinZero: "պետք է լինի >= 0",
    issueNetRequired: "պետք է տրամադրվի net_to_gross հաշվարկի համար",
    issueBirthYear: "պետք է լինի իրատեսական ամբողջ թվական",
    issuePensionParticipation: "պետք է լինի auto, mandatory, voluntary կամ none",
    issueStampDutySource: "պետք է լինի employee կամ employer",
    issueMustBeBoolean: "պետք է լինի boolean արժեք",
    warningHighGross: "Համախառն գումարը գերազանցում է 10,000,000 AMD-ը․ հաշվարկը թույլատրելի է, բայց պետք է վերանայել։",
    assumptionItEmployer:
      "IT-սերտիֆիկացված գործատուի նշանը պահպանվում է, բայց MVP-ում չի փոխում 2026 պահումները։",
    assumptionMicroEntrepreneur:
      "Միկրոձեռնարկատիրոջ համար MVP պարզեցված ռեժիմում կիրառվում է միայն եկամտային հարկը։",
    assumptionStampDutyEmployer:
      "Դրոշմանիշային վճարը ներկայացվում է որպես գործատուի վճարվող պարտադիր ծախս և չի պահվում աշխատողի զուտից։",
    assumptionPensionDefault: "Եթե birth_year-ը չի տրվել, կենսաթոշակային մասնակցությունը լռելյայն համարվում է պարտադիր։",
    assumptionHealthHistory:
      "Առողջության ապահովագրության պատմական իրավասությունը MVP-ում չի հաշվարկվում․ օգտագործվում է միայն ընթացիկ ամսվա համախառն գումարը։",
    assumptionReverseSolver: "Հակադարձ հաշվարկը օգտագործում է իտերատիվ լուծիչ < 1 AMD ճշգրտությամբ։",
    descriptionSocialInactive: "Այս հաշվարկի համար կենսաթոշակային/սոցիալական վճար չի կիրառվել։",
    descriptionSocialActive: "Կենսաթոշակային/սոցիալական վճարը հաշվարկված է Հայաստանի 2026 փուլային բանաձևով։",
    descriptionStampHigh: "Դրոշմանիշային վճար >1,000,000 AMD միջակայքի համար։",
    descriptionStampLow: "Դրոշմանիշային վճար <=1,000,000 AMD միջակայքի համար։",
    descriptionHealthInactive: "Այս եկամտային միջակայքի համար առողջության ապահովագրության համավճար չի կիրառվում։",
    descriptionHealthActive: "Աշխատողի առողջության ապահովագրության համավճարը հաշվարկված է ընթացիկ ամսվա համախառն միջակայքով։"
  }
};

const deductionLabels: Record<SupportedLocale, Record<Exclude<DeductionKey, "pit">, string>> = {
  en: {
    social: "PKS Employee Contrib.",
    stamp_employee: "Stamp Duty",
    health_employee: "Health Insurance"
  },
  "hy-AM": {
    social: "ՊԿՀ աշխ. վճար",
    stamp_employee: "Դրոշմ. վճար",
    health_employee: "Բժշկ. ապահովագրություն"
  }
};

export function resolveLocale(locale?: string): SupportedLocale {
  if (locale && SUPPORTED_LOCALES.has(locale as SupportedLocale)) {
    return locale as SupportedLocale;
  }
  return DEFAULT_LOCALE;
}

export function getLocalizedText(locale: SupportedLocale, key: MessageKey): string {
  return messageCatalogs[locale][key];
}

export function getDeductionLabel(locale: SupportedLocale, key: Exclude<DeductionKey, "pit">): string {
  return deductionLabels[locale][key];
}

/** Build the income-tax deduction label with the actual rate embedded, e.g. "Income Tax (20%)". */
export function buildPitLabel(locale: SupportedLocale, rate: number): string {
  const pct = `${(rate * 100).toFixed(0)}%`;
  return locale === "hy-AM" ? `Եկամտային հարկ (${pct})` : `Income Tax (${pct})`;
}

export function formatAmd(value: number, locale: SupportedLocale): string {
  return `${value.toLocaleString(locale)} AMD`;
}

export function buildIncomeTaxDescription(locale: SupportedLocale, incomeTaxRate: number, grossTotal: number): string {
  if (locale === "hy-AM") {
    return `Եկամտային հարկ ${(incomeTaxRate * 100).toFixed(0)}% դրույքաչափով ${grossTotal.toLocaleString(locale)} AMD համախառն գումարի համար։`;
  }
  return `Income tax at ${(incomeTaxRate * 100).toFixed(0)}% of gross total ${grossTotal.toLocaleString(locale)} AMD.`;
}

export function localizedIssue(path: string, message: string): ValidationIssue {
  return { path, message };
}
