import { test, expect } from "@playwright/test";

test("home page loads without console errors and shows the connect wallet button", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto("/");

  await expect(page).toHaveTitle(/PiggyBank/);
  await expect(page.getByRole("heading", { name: /PiggyBank DApp/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /Connect Wallet/i })).toBeVisible();
  expect(errors).toEqual([]);
});
