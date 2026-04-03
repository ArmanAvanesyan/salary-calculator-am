import {
  DEFAULT_LOCALE,
  calculateSalary,
  formatAmd,
  getLocalizedText,
  resolveLocale,
  type CalculationRequest,
  type SupportedLocale,
  ValidationError
} from "../../core/src/index";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const styles = `
  :host {
    --salary-font-family: ui-sans-serif, system-ui, sans-serif;
    --salary-color-text: #172033;
    --salary-color-muted: #486182;
    --salary-color-border: #d5deec;
    --salary-card-bg: #ffffff;
    --salary-card-bg-end: #f7faff;
    --salary-card-radius: 16px;
    --salary-card-padding: 16px;
    --salary-card-shadow: 0 8px 24px rgba(23, 32, 51, 0.08);
    --salary-color-error: #a11b1b;
    display: block;
    font-family: var(--salary-font-family);
    color: var(--salary-color-text);
  }

  .card {
    border: 1px solid var(--salary-color-border);
    border-radius: var(--salary-card-radius);
    padding: var(--salary-card-padding);
    background: linear-gradient(180deg, var(--salary-card-bg) 0%, var(--salary-card-bg-end) 100%);
    box-shadow: var(--salary-card-shadow);
  }

  .kicker {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--salary-color-muted);
    margin: 0 0 8px;
  }

  .total {
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 16px;
  }

  .breakdown {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 4px;
  }

  details.row {
    border: 1px solid var(--salary-color-border);
    border-radius: 10px;
    padding: 8px 10px;
    background: rgba(255, 255, 255, 0.6);
  }

  details.row summary {
    display: flex;
    align-items: center;
    column-gap: 8px;
    font-size: 14px;
    cursor: pointer;
    list-style: none;
  }

  /* Label: fills remaining space, wraps if needed */
  details.row summary span {
    flex: 1;
    min-width: 0;
  }

  /* Amount: fixed-width column, right-aligned, tabular digits so
     columns (units, tens, hundreds…) line up across all rows */
  details.row summary strong {
    white-space: nowrap;
    flex-shrink: 0;
    min-width: 8.5em;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  /* Chevron: fixed-width column so the amount column's right edge
     is always at exactly the same x-position */
  details.row summary::after {
    content: "▸";
    color: var(--salary-color-muted);
    font-size: 12px;
    flex-shrink: 0;
    width: 1em;
    text-align: center;
  }

  details.row summary::-webkit-details-marker {
    display: none;
  }

  details.row[open] summary::after {
    content: "▾";
  }

  .desc {
    margin: 8px 0 0;
    font-size: 13px;
    color: var(--salary-color-muted);
    line-height: 1.45;
  }

  .error {
    color: var(--salary-color-error);
    font-weight: 600;
  }
`;

export class SalaryCalculatorElement extends HTMLElement {
  private readonly rootNode: ShadowRoot;

  private _config: CalculationRequest | null = null;

  private _locale: SupportedLocale = DEFAULT_LOCALE;

  constructor() {
    super();
    this.rootNode = this.attachShadow({ mode: "open" });
  }

  static get observedAttributes(): string[] {
    return ["config", "locale"];
  }

  get config(): CalculationRequest | null {
    return this._config;
  }

  set config(value: CalculationRequest | null) {
    this._config = value;
    this.render();
  }

  get locale(): SupportedLocale {
    return this._locale;
  }

  set locale(value: SupportedLocale | string) {
    this._locale = resolveLocale(value);
    this.render();
  }

  connectedCallback(): void {
    this._locale = resolveLocale(this.getAttribute("locale") ?? DEFAULT_LOCALE);
    if (this.syncConfigFromAttribute()) {
      this.render();
    }
  }

  attributeChangedCallback(name: string): void {
    if (name === "config") {
      if (this.syncConfigFromAttribute()) {
        this.render();
      }
      return;
    }

    if (name === "locale") {
      this._locale = resolveLocale(this.getAttribute("locale") ?? DEFAULT_LOCALE);
      if (this.syncConfigFromAttribute()) {
        this.render();
      }
    }
  }

  /**
   * Reads `config` attribute into `_config`. On invalid JSON, renders the JSON error and returns false
   * so callers do not call `render()` (which would overwrite with the generic “provide config” message).
   */
  private syncConfigFromAttribute(): boolean {
    const rawConfig = this.getAttribute("config");
    if (!rawConfig) {
      this._config = null;
      return true;
    }

    try {
      this._config = JSON.parse(rawConfig) as CalculationRequest;
      return true;
    } catch {
      this._config = null;
      this.renderError(getLocalizedText(this._locale, "configMustBeValidJson"));
      return false;
    }
  }

  private render(): void {
    if (!this._config) {
      this.renderError(getLocalizedText(this._locale, "provideConfig"));
      return;
    }

    try {
      const result = calculateSalary({
        ...this._config,
        locale: this._locale
      });
      const deductionsHtml = result.deductions
        .map((deduction: (typeof result.deductions)[number]) => {
          const label = escapeHtml(deduction.label);
          const desc = escapeHtml(deduction.description);
          const amt = formatAmd(deduction.amount, result.locale);
          return `<li><details class="row">
            <summary>
              <span>${label}</span>
              <strong data-key="${deduction.key}">${escapeHtml(amt)}</strong>
            </summary>
            <p class="desc">${desc}</p>
          </details></li>`;
        })
        .join("");

      const totalLabel =
        result.calculation_direction === "gross_to_net"
          ? getLocalizedText(result.locale, "netSalary")
          : getLocalizedText(result.locale, "requiredGrossSalary");
      const totalValue =
        result.calculation_direction === "gross_to_net" ? result.net_salary : result.gross_total;
      const totalFormatted = escapeHtml(formatAmd(totalValue, result.locale));

      this.rootNode.innerHTML = `
        <style>${styles}</style>
        <section class="card" role="region" aria-label="${escapeHtml(totalLabel)}">
          <p class="kicker">${escapeHtml(totalLabel)}</p>
          <p class="total" data-testid="salary-total" aria-live="polite">${totalFormatted}</p>
          <ul class="breakdown" aria-label="Deductions">${deductionsHtml}</ul>
        </section>
      `;

      this.dispatchEvent(
        new CustomEvent("salary-calculated", {
          detail: result,
          bubbles: true
        })
      );
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        this.renderError(
          error.issues.map((issue: (typeof error.issues)[number]) => `${issue.path}: ${issue.message}`).join(", ")
        );
        return;
      }
      this.renderError(getLocalizedText(this._locale, "unexpectedCalculationFailure"));
    }
  }

  private renderError(message: string): void {
    const safe = escapeHtml(message);
    const kicker = escapeHtml(getLocalizedText(this._locale, "calculationError"));
    this.rootNode.innerHTML = `
      <style>${styles}</style>
      <section class="card" role="region" aria-labelledby="salary-error-heading">
        <p class="kicker" id="salary-error-heading">${kicker}</p>
        <p class="error" data-testid="salary-error" role="alert">${safe}</p>
      </section>
    `;
  }
}
