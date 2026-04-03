import type {
  CalculationDirection,
  CalculationResult,
  PensionParticipation,
  SupportedLocale,
} from "@salary/core";
import { SalaryCalculator } from "@salary/react";
import { useState } from "react";
import type { AppLocale } from "./i18n";
import { t } from "./i18n";
import { LocaleToggle } from "./LocaleToggle";
import { OptionsCard } from "./OptionsCard";
import { SalaryInputCard } from "./SalaryInputCard";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./useTheme";

export function SalaryWidgetPage() {
  // ── Input state ───────────────────────────────────────────────────────────
  const [direction, setDirection] = useState<CalculationDirection>("gross_to_net");
  const [amount, setAmount] = useState<number | "">("");
  const [itBenefit, setItBenefit] = useState(false);
  const [healthInsurance, setHealthInsurance] = useState(true);
  const [pension, setPension] = useState<PensionParticipation>("mandatory");

  // ── UI / locale ───────────────────────────────────────────────────────────
  const [locale, setLocale] = useState<AppLocale>("hy-AM");
  const { theme, setTheme } = useTheme();

  // ── Output (available for future use: copy-to-clipboard, analytics) ───────
  const [_lastResult, setLastResult] = useState<CalculationResult | null>(null);

  // ── Russian UI falls back to English for the web component ───────────────
  const wcLocale: SupportedLocale = locale === "ru" ? "en" : locale;

  // ── Derived config — rebuilt every render, no useEffect needed ────────────
  const liveConfig =
    amount === ""
      ? null
      : {
          calculation_direction: direction,
          ...(direction === "gross_to_net"
            ? { gross_salary: amount }
            : { net_salary: amount }),
          r_and_d_incentive: itBenefit,
          pension_participation: pension,
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear(),
        };

  function handleDirectionChange(next: CalculationDirection) {
    // Keep the current amount — the same number is reinterpreted in the new
    // direction and the calculator recalculates immediately.
    setDirection(next);
  }

  return (
    <div className="page">
      {/* Page header */}
      <header className="widget-page-header">
        <h1 className="widget-page-header__title">{t("page_title", locale)}</h1>
        <div className="header-controls">
          <ThemeToggle theme={theme} onChange={setTheme} />
          <LocaleToggle locale={locale} onChange={setLocale} />
        </div>
      </header>

      {/* 3-zone layout */}
      <div className="widget-layout">
        {/* Zone A — salary input */}
        <div className="zone-a">
          <SalaryInputCard
            direction={direction}
            amount={amount}
            locale={locale}
            onDirectionChange={handleDirectionChange}
            onAmountChange={setAmount}
          />
        </div>

        {/* Zone B — options */}
        <div className="zone-b">
          <OptionsCard
            itBenefit={itBenefit}
            healthInsurance={healthInsurance}
            pension={pension}
            locale={locale}
            onItChange={setItBenefit}
            onHealthInsuranceChange={setHealthInsurance}
            onPensionChange={setPension}
          />
        </div>

        {/* Zone C — result (web component, unchanged) */}
        <div className="zone-c">
          {liveConfig ? (
            <SalaryCalculator
              config={liveConfig}
              locale={wcLocale}
              onCalculated={setLastResult}
              className="widget-result"
            />
          ) : (
            <div className="zone-card zone-c-empty" aria-live="polite">
              <p>{t("result_empty", locale)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
