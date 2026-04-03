export type AppLocale = "en" | "hy-AM" | "ru";

const messages = {
  en: {
    page_title: "Armenia 2026 Salary Calculator",
    direction_gross: "Gross salary",
    direction_net: "Net salary",
    switch_to_gross: "Switch to Gross salary",
    switch_to_net: "Switch to Net salary",
    amount_placeholder: "Enter amount",
    options_title: "Tax & Pension Options",

    // IT benefit
    it_benefit: "IT Sector Tax Benefit (10% Income Tax)",
    it_benefit_desc: "Do you work at a company that benefits from IT sector tax incentives?",

    // Health insurance
    health_insurance: "Health Insurance Payer",
    health_insurance_desc: "Are you covered by mandatory health insurance?",

    // Pension — section label
    pension_label: "Mandatory Cumulative Pension System (PKS)",

    // Pension — option labels
    pension_none: "No Participation",
    pension_voluntary: "Voluntary (Joined after 07/2018)",
    pension_mandatory: "Mandatory / Pre-2018 Voluntary",

    // Pension — rate lines (technical)
    pension_none_rate: "0% Contribution",
    pension_voluntary_rate: "5% Employee contribution (max 56,250 ֏)",
    pension_mandatory_rate: "10% Total contribution (state matched/capped)",

    // Pension — conversational "yes/no" lines
    pension_none_alt: "No, I haven't joined",
    pension_voluntary_alt: "Yes, I joined voluntarily after 07/2018",
    pension_mandatory_alt: "Yes, I joined compulsorily or voluntarily before 07/2018",

    // Result
    result_empty: "Enter a salary amount above to see your calculation.",
  },
  "hy-AM": {
    page_title: "Հայաստան 2026 Աշխատավարձի Հաշվիչ",
    direction_gross: "Գրանցված աշխատավարձ",
    direction_net: "Մաքուր աշխատավարձ",
    switch_to_gross: "Անցնել գրանցված աշխատավարձի",
    switch_to_net: "Անցնել մաքուր աշխատավարձի",
    amount_placeholder: "Մուտքագրեք գումարը",
    options_title: "Հարկ և կենսաթոշակ",

    // IT benefit
    it_benefit: "ՏՏ ոլորտի հարկային արտոնություն (10% եկամտահարկ)",
    it_benefit_desc: "Աշխատո՞ւմ եք ՏՏ ոլորտի հարկային արտոնություն ունեցող ընկերությունում",

    // Health insurance
    health_insurance: "Առողջության ապահովագրության վճարող",
    health_insurance_desc: "Ձեզ վրա տարածվո՞ւմ է պարտադիր բժշկական ապահովագրությունը",

    // Pension — section label
    pension_label: "Կուտակային կենսաթոշակային համակարգ (ՊԿՀ)",

    // Pension — option labels
    pension_none: "Չեմ մասնակցում",
    pension_voluntary: "Կամավոր (07/2018-ից հետո)",
    pension_mandatory: "Պարտադիր / 2018-ից առաջ կամավոր",

    // Pension — rate lines (technical)
    pension_none_rate: "0% վճար",
    pension_voluntary_rate: "5% աշխատողի վճար (max 56,250 ֏)",
    pension_mandatory_rate: "10% ընդհանուր վճար (պետական համհավասարեցմամբ)",

    // Pension — conversational "yes/no" lines
    pension_none_alt: "Ոչ, չեմ միացել",
    pension_voluntary_alt: "Այո, կամավոր եղանակով 07/2018-ից հետո",
    pension_mandatory_alt: "Այո, պարտադիր կամ 07/2018-ից առաջ կամավոր",

    // Result
    result_empty: "Մուտքագրեք աշխատավարձի գումարը հաշվարկն ստանալու համար։",
  },
  ru: {
    page_title: "Калькулятор зарплаты Армения 2026",
    direction_gross: "Зарегистрированная зарплата",
    direction_net: "Чистая зарплата",
    switch_to_gross: "Переключить на брутто",
    switch_to_net: "Переключить на нетто",
    amount_placeholder: "Введите сумму",
    options_title: "Налоги и пенсия",

    // IT benefit
    it_benefit: "Налоговая льгота IT-сектора (10% подоходный налог)",
    it_benefit_desc: "Вы работаете в компании, пользующейся налоговыми льготами IT-сектора?",

    // Health insurance
    health_insurance: "Плательщик медицинского страхования",
    health_insurance_desc: "На вас распространяется обязательное медицинское страхование?",

    // Pension — section label
    pension_label: "Обязательная накопительная пенсионная система (НПС)",

    // Pension — option labels
    pension_none: "Не участвую",
    pension_voluntary: "Добровольно (после 07/2018)",
    pension_mandatory: "Обязательно / До 2018 добровольно",

    // Pension — rate lines (technical)
    pension_none_rate: "0% взнос",
    pension_voluntary_rate: "5% взнос работника (макс. 56,250 ֏)",
    pension_mandatory_rate: "10% общий взнос (с государственным софинансированием)",

    // Pension — conversational "yes/no" lines
    pension_none_alt: "Нет, я не вступил(а)",
    pension_voluntary_alt: "Да, добровольно после 07/2018",
    pension_mandatory_alt: "Да, обязательно или добровольно до 07/2018",

    // Result
    result_empty: "Введите сумму зарплаты выше, чтобы увидеть расчёт.",
  },
} as const satisfies Record<AppLocale, Record<string, string>>;

export type MessageKey = keyof (typeof messages)["en"];

export function t(key: MessageKey, locale: AppLocale): string {
  const catalog = messages[locale] ?? messages.en;
  return (catalog as Record<string, string>)[key] ?? messages.en[key];
}
