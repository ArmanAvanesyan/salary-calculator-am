import { expect, test } from "@playwright/test";

test("React wrapper renders gross-to-net fixture", async ({ page }) => {
  await page.goto("/react-smoke.html");

  await expect(page.getByTestId("salary-total")).toHaveText("223,700 AMD");
  await expect(page.locator('[data-key="pit"]')).toHaveText("60,000 AMD");
});
