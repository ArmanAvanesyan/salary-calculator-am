import "hrm_ui_lib/assets/styles/styles.css";
import "@salary/web-component";
import "@salary/demo-widget-chrome/widget-page.css";

import { mountIframeChild } from "@salary/iframe-host";
import { SalaryWidgetPage } from "@salary/demo-widget-chrome";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const params = new URLSearchParams(location.search);
const parents =
  params
    .get("parents")
    ?.split(",")
    .map((o) => o.trim())
    .filter(Boolean) ?? [];

mountIframeChild({ allowedParentOrigins: parents });

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("#root missing");

createRoot(rootEl).render(
  <StrictMode>
    <SalaryWidgetPage />
  </StrictMode>,
);
