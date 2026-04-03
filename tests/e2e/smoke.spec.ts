import { expect, test, type Page } from "@playwright/test";

// All tests share a 300,000 AMD gross salary (unless noted).
// Known values at that input (mandatory pension, no IT benefit, en locale):
//   PIT:    300,000 × 20%        = 60,000 AMD
//   Pension (mandatory):
//           300,000 × 10% − 25,000 = 5,000 AMD
//   IT-benefit PIT: 300,000 × 10% = 30,000 AMD

function salaryInput(page: Page) {
  return page.locator(".salary-input-card").getByRole("textbox");
}

test.describe("Widget page — empty state", () => {
  test("shows placeholder card when no amount is entered", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".zone-c-empty")).toBeVisible();
    await expect(page.getByTestId("salary-total")).not.toBeVisible();
  });
});

async function switchToEnglish(page: Page) {
  await page.goto("/");
  await page.locator(".widget-page-header").getByText("EN", { exact: true }).click();
}

test.describe("Widget page — real-time result", () => {
  test.beforeEach(async ({ page }) => {
    await switchToEnglish(page);
  });

  test("result appears instantly when amount is typed", async ({ page }) => {
    await salaryInput(page).fill("300000");
    await expect(page.getByTestId("salary-total")).toBeVisible();
    await expect(page.getByTestId("salary-total")).toContainText("AMD");
    await expect(page.locator(".zone-c-empty")).not.toBeVisible();
  });

  test("IT benefit toggle halves income tax (20% → 10%)", async ({ page }) => {
    await salaryInput(page).fill("300000");
    await expect(page.locator('[data-key="pit"]')).toHaveText("60,000 AMD");

    await page
      .locator(".options-card__row")
      .filter({ hasText: /IT sector tax benefit/i })
      .locator(".controller--switch")
      .click();
    await expect(page.locator('[data-key="pit"]')).toHaveText("30,000 AMD");
  });

  test("pension option change updates social deduction", async ({ page }) => {
    await salaryInput(page).fill("300000");
    // With participation (non-none), 300k hits the 5% low band → 15,000 AMD
    await expect(page.locator('[data-key="social"]')).toHaveText("15,000 AMD");

    // HRM hides native radios; click the visible option label
    await page.locator(".options-card__section").getByText("No Participation").click();
    await expect(page.locator('[data-key="social"]')).toHaveText("0 AMD");
  });

  test("switching direction to net-to-gross shows required gross label", async ({ page }) => {
    await page.locator(".salary-input-card").getByText("Net salary", { exact: true }).click();
    await salaryInput(page).fill("200000");
    await expect(page.getByTestId("salary-total")).toBeVisible();
    await expect(page.locator("salary-calculator")).toContainText("Required gross salary");
  });

  test("locale toggle switches all labels to Armenian instantly", async ({ page }) => {
    await salaryInput(page).fill("300000");

    await page.locator(".widget-page-header").getByText("ՀԱՅ", { exact: true }).click();

    await expect(page.getByText("Գրանցված աշխատավարձ")).toBeVisible();
    await expect(page.locator("salary-calculator")).toContainText("Զուտ աշխատավարձ");
  });

  test("locale toggle switches back to English", async ({ page }) => {
    await salaryInput(page).fill("300000");
    await page.locator(".widget-page-header").getByText("ՀԱՅ", { exact: true }).click();
    await page.locator(".widget-page-header").getByText("EN", { exact: true }).click();

    await expect(page.getByText("Gross salary")).toBeVisible();
    await expect(page.locator("salary-calculator")).toContainText("Net salary");
  });
});
