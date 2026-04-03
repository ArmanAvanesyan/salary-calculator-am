import { expect, test } from "@playwright/test";

test("iframe child renders gross-to-net fixture after postMessage", async ({ page }) => {
  await page.goto("/iframe-lab.html");

  const frame = page.frameLocator("#salary-frame");
  await expect(frame.getByTestId("salary-total")).toHaveText("223,700 AMD");
  await expect(frame.locator('[data-key="pit"]')).toHaveText("60,000 AMD");
});
