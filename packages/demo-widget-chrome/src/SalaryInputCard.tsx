import type { CalculationDirection } from "@salary/core";
import { Tab } from "hrm_ui_lib/components/Tab";
import { Input } from "hrm_ui_lib/components/Input";
import { t } from "./i18n";
import type { AppLocale } from "./i18n";

interface SalaryInputCardProps {
  direction: CalculationDirection;
  amount: number | "";
  locale: AppLocale;
  onDirectionChange: (direction: CalculationDirection) => void;
  onAmountChange: (amount: number | "") => void;
}

export function SalaryInputCard({
  direction,
  amount,
  locale,
  onDirectionChange,
  onAmountChange,
}: SalaryInputCardProps) {
  const directionTabs = [
    { value: "gross_to_net" as CalculationDirection, label: t("direction_gross", locale) },
    { value: "net_to_gross" as CalculationDirection, label: t("direction_net", locale) },
  ];

  return (
    <div className="zone-card salary-input-card">
      <div className="salary-input-card__header">
        <Tab
          tabItems={directionTabs}
          selectedValue={direction}
          onSelect={(v) => onDirectionChange(v as CalculationDirection)}
          type="secondary"
          size="small"
        />
      </div>
      <Input
        key={direction}
        type="numeric"
        currentValue={amount === "" ? "" : String(amount)}
        placeholder={t("amount_placeholder", locale)}
        currencySymbol="֏"
        thousandSeparator=","
        handleChange={(_e, value) => {
          const digits = value.replace(/\D/g, "");
          onAmountChange(digits === "" ? "" : parseInt(digits, 10));
        }}
        size="large"
      />
    </div>
  );
}
