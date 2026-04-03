import type { PensionParticipation } from "@salary/core";
import { RadioGroup } from "hrm_ui_lib/components/Radio";
import { Switcher } from "hrm_ui_lib/components/Switcher";
import { t } from "./i18n";
import type { AppLocale } from "./i18n";

interface OptionsCardProps {
  itBenefit: boolean;
  healthInsurance: boolean;
  pension: PensionParticipation;
  locale: AppLocale;
  onItChange: (value: boolean) => void;
  onHealthInsuranceChange: (value: boolean) => void;
  onPensionChange: (value: PensionParticipation) => void;
}

const PENSION_VALUES: PensionParticipation[] = ["none", "voluntary", "mandatory"];

export function OptionsCard({
  itBenefit,
  healthInsurance,
  pension,
  locale,
  onItChange,
  onHealthInsuranceChange,
  onPensionChange,
}: OptionsCardProps) {
  const pensionOptions = PENSION_VALUES.map((value) => {
    const labelKey =
      value === "none"
        ? "pension_none"
        : value === "voluntary"
          ? "pension_voluntary"
          : "pension_mandatory";
    const rateKey =
      value === "none"
        ? "pension_none_rate"
        : value === "voluntary"
          ? "pension_voluntary_rate"
          : "pension_mandatory_rate";
    const altKey =
      value === "none"
        ? "pension_none_alt"
        : value === "voluntary"
          ? "pension_voluntary_alt"
          : "pension_mandatory_alt";

    return {
      value,
      label: t(labelKey, locale),
      helperText: `${t(rateKey, locale)} · ${t(altKey, locale)}`,
    };
  });

  return (
    <div className="zone-card options-card">
      <h2 className="options-card__title">{t("options_title", locale)}</h2>

      {/* IT Sector toggle */}
      <div className="options-card__row">
        <Switcher
          selectedValue={itBenefit}
          onClick={onItChange}
          label={t("it_benefit", locale)}
          hasSpaceBetween
          size="small"
        />
        <span className="options-card__row-desc">{t("it_benefit_desc", locale)}</span>
      </div>

      {/* Health Insurance toggle */}
      <div className="options-card__row">
        <Switcher
          selectedValue={healthInsurance}
          onClick={onHealthInsuranceChange}
          label={t("health_insurance", locale)}
          hasSpaceBetween
          size="small"
        />
        <span className="options-card__row-desc">{t("health_insurance_desc", locale)}</span>
      </div>

      {/* Pension radio group */}
      <div className="options-card__section">
        <RadioGroup
          label={t("pension_label", locale)}
          selected={pension}
          options={pensionOptions}
          handleChange={(value) => onPensionChange(value as PensionParticipation)}
        />
      </div>
    </div>
  );
}
