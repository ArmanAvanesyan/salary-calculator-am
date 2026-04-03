import { Tab } from "hrm_ui_lib/components/Tab";
import type { AppLocale } from "./i18n";

interface LocaleToggleProps {
  locale: AppLocale;
  onChange: (locale: AppLocale) => void;
}

const tabItems = [
  { value: "en" as AppLocale, label: "EN" },
  { value: "hy-AM" as AppLocale, label: "ՀԱՅ" },
  { value: "ru" as AppLocale, label: "РУ" },
];

export function LocaleToggle({ locale, onChange }: LocaleToggleProps) {
  return (
    <Tab
      tabItems={tabItems}
      selectedValue={locale}
      onSelect={(v) => onChange(v as AppLocale)}
      type="secondary"
      size="small"
    />
  );
}
