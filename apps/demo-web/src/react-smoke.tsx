import type { CalculationRequest } from "@salary/core";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { SalaryCalculator } from "@salary/react";

const config: CalculationRequest = {
  calculation_direction: "gross_to_net",
  gross_salary: 300000,
  birth_year: 1990,
  month: 1,
  year: 2026
};

const rootEl = document.querySelector("#root");
if (!rootEl) {
  throw new Error("#root missing");
}

createRoot(rootEl).render(
  <StrictMode>
    <SalaryCalculator config={config} locale="en" />
  </StrictMode>
);
