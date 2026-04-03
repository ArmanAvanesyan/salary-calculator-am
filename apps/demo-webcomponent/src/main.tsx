import "hrm_ui_lib/assets/styles/styles.css";
import "@salary/web-component";
import "@salary/demo-widget-chrome/widget-page.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SalaryWidgetPage } from "@salary/demo-widget-chrome";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("#root missing");

createRoot(rootEl).render(
  <StrictMode>
    <SalaryWidgetPage />
  </StrictMode>,
);
