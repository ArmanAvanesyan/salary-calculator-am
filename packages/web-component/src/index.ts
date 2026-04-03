import { SalaryCalculatorElement } from "./salary-calculator-element";

if (!customElements.get("salary-calculator")) {
  customElements.define("salary-calculator", SalaryCalculatorElement);
}

export { SalaryCalculatorElement };
