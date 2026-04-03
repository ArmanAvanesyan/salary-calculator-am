import { describe, expect, it } from "vitest";

import fixtureData from "../../../tests/fixtures/armenia-2026.json";
import { calculateSalary, resolveCalculatorConfig, ValidationError } from "./index";

describe("@salary/core", () => {
  it("matches the documented golden gross-to-net fixtures", () => {
    for (const fixture of fixtureData.gross_to_net_cases) {
      const result = calculateSalary({
        calculation_direction: "gross_to_net",
        gross_salary: fixture.gross_salary,
        birth_year: 1990,
        month: 1,
        year: 2026
      });

      expect(result.net_salary).toBe(fixture.expected_net_salary);
      expect(result.locale).toBe("en");
    }
  });

  it("round-trips reverse calculation within 1 AMD", () => {
    const original = calculateSalary({
      calculation_direction: "gross_to_net",
      gross_salary: 800_000,
      birth_year: 1990,
      month: 1,
      year: 2026
    });

    const reversed = calculateSalary({
      calculation_direction: "net_to_gross",
      net_salary: original.net_salary,
      birth_year: 1990,
      month: 1,
      year: 2026
    });

    expect(Math.abs(reversed.gross_salary - 800_000)).toBeLessThanOrEqual(1);
  });

  it("supports employer-paid stamp duty without reducing employee net", () => {
    const employeePaid = calculateSalary({
      calculation_direction: "gross_to_net",
      gross_salary: 300_000,
      birth_year: 1990,
      month: 1,
      year: 2026
    });

    const employerPaid = calculateSalary({
      calculation_direction: "gross_to_net",
      gross_salary: 300_000,
      birth_year: 1990,
      month: 1,
      year: 2026,
      stamp_duty_source: "employer"
    });

    expect(employerPaid.net_salary - employeePaid.net_salary).toBe(1_000);
    expect(employerPaid.statutory_costs.stamp_total).toBe(1_000);
    expect(employerPaid.statutory_costs.stamp_employee).toBe(0);
  });

  it("uses simplified micro-entrepreneur logic in MVP", () => {
    const result = calculateSalary({
      calculation_direction: "gross_to_net",
      gross_salary: 300_000,
      micro_entrepreneur: true,
      month: 1,
      year: 2026
    });

    expect(result.net_salary).toBe(240_000);
    expect(result.deductions.find((deduction) => deduction.key === "social")?.amount).toBe(0);
    expect(result.assumptions).toContain("Micro-entrepreneur handling uses MVP simplified mode: only income tax is applied.");
  });

  it("rejects unknown config fields", () => {
    expect(() =>
      resolveCalculatorConfig({
        healthInsurance: {
          enabled: true,
          unsupported: true
        } as unknown as never
      })
    ).toThrow(ValidationError);
  });

  it("localizes labels and assumptions for Armenian", () => {
    const result = calculateSalary({
      calculation_direction: "gross_to_net",
      gross_salary: 300_000,
      birth_year: 1990,
      month: 1,
      year: 2026,
      locale: "hy-AM"
    });

    expect(result.locale).toBe("hy-AM");
    expect(result.deductions.find((deduction) => deduction.key === "pit")?.label).toBe("Եկամտային հարկ (20%)");
    expect(result.deductions.find((deduction) => deduction.key === "health_employee")?.description).toContain("համավճարը");
    expect(result.assumptions.at(-1)).toContain("Առողջության ապահովագրության պատմական իրավասությունը");
  });

  it("applies pension minimum base of 75,000 AMD for gross below the floor", () => {
    // gross = 50,000 < minimumBase (75,000) → pension calculated on 75,000
    // social = 75,000 × 5% = 3,750 (not 50,000 × 5% = 2,500)
    // pit = 50,000 × 20% = 10,000 | stamp = 1,000 | health = 0
    // net = 50,000 − 10,000 − 3,750 − 1,000 = 35,250
    const result = calculateSalary({
      calculation_direction: "gross_to_net",
      gross_salary: 50_000,
      birth_year: 1990,
      month: 1,
      year: 2026
    });

    expect(result.deductions.find((d) => d.key === "social")?.amount).toBe(3_750);
    expect(result.net_salary).toBe(35_250);
  });

  it("does not apply minimum base floor when gross equals 75,000 AMD", () => {
    // gross = 75,000 = minimumBase → no adjustment; pension = 75,000 × 5% = 3,750
    const result = calculateSalary({
      calculation_direction: "gross_to_net",
      gross_salary: 75_000,
      birth_year: 1990,
      month: 1,
      year: 2026
    });

    expect(result.deductions.find((d) => d.key === "social")?.amount).toBe(3_750);
  });

  it("falls back to English for unsupported locales", () => {
    const result = calculateSalary({
      calculation_direction: "gross_to_net",
      gross_salary: 300_000,
      birth_year: 1990,
      month: 1,
      year: 2026,
      locale: "fr" as unknown as string
    });

    expect(result.locale).toBe("en");
    expect(result.deductions.find((deduction) => deduction.key === "pit")?.label).toBe("Income Tax (20%)");
  });
});
