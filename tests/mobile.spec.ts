import { test, expect } from "@playwright/test";

/* Runs under the mobile-chromium project (iPhone 13 emulation, configured
   in playwright.config.ts). This is the primary smoke target: the mobile
   layout has no video, no ScrollTrigger pin, no canvas sampling — it's
   IntersectionObserver reveals only, so it's deterministic and fast in
   headless Chromium. */

test("loads, reveals content on scroll, and submits the inquiry form", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  await expect(page).toHaveTitle(/FORMA STUDIO/);
  await expect(page.locator('[data-experience="mobile"]')).toBeVisible();

  await expect(
    page.getByRole("button", { name: /forma studio — back to start/i })
  ).toBeVisible();

  await page.getByRole("button", { name: "Menu" }).click();
  const menu = page.locator("#mobile-menu");
  await expect(menu.getByRole("button", { name: /^Studio/ })).toBeVisible();
  await menu.getByRole("button", { name: "Close", exact: true }).click();

  await page.locator("#works").scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: "Selected Works" })).toBeVisible();

  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByLabel("Your email").fill("press@example.com");
  await page.getByRole("button", { name: "Send" }).click();
  // Source copy uses a curly apostrophe (U+2019) — match loosely so the
  // test doesn't depend on getting that character exactly right.
  await expect(page.getByText(/Thank you/)).toBeVisible();

  expect(errors).toEqual([]);
});
