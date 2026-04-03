import "@salary/web-component";

import type { CalculationRequest } from "@salary/core";

type SalaryCalcEl = HTMLElement & {
  config: CalculationRequest | null;
  locale?: string;
};

export type EnhanceSalaryWidgetOptions = {
  /** Root to query from (default: `document`). */
  root?: Document | ParentNode;
  /** Element to hide after enhancement (default: `#ssr-result`). */
  staticFallbackSelector?: string;
  /** Wrapper to show after enhancement (default: `#wc-container`). */
  widgetContainerSelector?: string;
  /** The custom element (default: `salary-calculator`). */
  widgetSelector?: string;
};

/**
 * Progressive enhancement: after server-rendered HTML and this script load, show the
 * interactive `<salary-calculator>` and hide the static fallback block.
 *
 * Reads `data-salary-config` (JSON) and optional `data-salary-locale` on the widget element
 * and assigns the corresponding properties.
 */
export async function enhanceSalaryWidget(
  options?: EnhanceSalaryWidgetOptions,
): Promise<void> {
  const root = options?.root ?? document;
  const staticSel = options?.staticFallbackSelector ?? "#ssr-result";
  const containerSel = options?.widgetContainerSelector ?? "#wc-container";
  const widgetSel = options?.widgetSelector ?? "salary-calculator";

  await customElements.whenDefined("salary-calculator");

  const widget = root.querySelector(widgetSel);
  if (!(widget instanceof HTMLElement)) {
    return;
  }

  const raw = widget.getAttribute("data-salary-config");
  if (raw) {
    try {
      const config = JSON.parse(raw) as CalculationRequest;
      (widget as SalaryCalcEl).config = config;
    } catch {
      /* keep server-only view */
    }
  }

  const locRaw = widget.getAttribute("data-salary-locale");
  if (locRaw) {
    (widget as SalaryCalcEl).locale = locRaw;
  }

  const staticEl = root.querySelector(staticSel);
  const container = root.querySelector(containerSel);
  if (container instanceof HTMLElement) {
    container.style.display = "block";
  }
  if (staticEl instanceof HTMLElement) {
    staticEl.style.display = "none";
  }
}
