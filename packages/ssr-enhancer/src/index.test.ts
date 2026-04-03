/** @vitest-environment jsdom */

import { beforeAll, describe, expect, test } from "vitest";

import { enhanceSalaryWidget } from "./index";

describe("enhanceSalaryWidget", () => {
  beforeAll(async () => {
    await import("@salary/web-component");
  });

  test("shows widget container and hides static fallback", async () => {
    const config = {
      calculation_direction: "gross_to_net" as const,
      gross_salary: 100_000,
      pension_participation: "mandatory" as const,
      month: 1,
      year: 2026,
    };

    const json = JSON.stringify(config);
    document.body.innerHTML = `
      <div id="ssr-result" style="display:block">static</div>
      <div id="wc-container" style="display:none">
        <salary-calculator id="widget" data-salary-config='${json}' data-salary-locale="en"></salary-calculator>
      </div>
    `;

    await enhanceSalaryWidget();

    const staticEl = document.getElementById("ssr-result") as HTMLElement;
    const wc = document.getElementById("wc-container") as HTMLElement;
    expect(staticEl.style.display).toBe("none");
    expect(wc.style.display).toBe("block");
  });
});
