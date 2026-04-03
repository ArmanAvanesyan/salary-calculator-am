import { Tab } from "hrm_ui_lib/components/Tab";
import type { Theme } from "./useTheme";

interface ThemeToggleProps {
  theme: Theme;
  onChange: (theme: Theme) => void;
}

const tabItems = [
  { value: "light" as Theme, label: "☀" },
  { value: "system" as Theme, label: "Auto" },
  { value: "dark" as Theme, label: "☽" },
];

export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  return (
    <Tab
      tabItems={tabItems}
      selectedValue={theme}
      onSelect={(v) => onChange(v as Theme)}
      type="secondary"
      size="small"
    />
  );
}
