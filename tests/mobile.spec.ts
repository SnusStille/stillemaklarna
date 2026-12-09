import { test, expect } from "@playwright/test";

/* Runs under the mobile-chromium project (iPhone 13 emulation, configured
   in playwright.config.ts). This is the primary smoke target: the mobile
   layout has no video, no ScrollTrigger pin, no canvas sampling — it's
   IntersectionObserver reveals only, so it's deterministic and fast in
   headless Chromium. */

test("loads the Swedish profile and exposes mobile navigation and contact links", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  await expect(page).toHaveTitle(/Julia Stille/);
  await expect(page.locator('[data-experience="mobile"]')).toBeVisible();

  await expect(
    page.getByRole("button", { name: /Julia Stille – till sidans början/i })
  ).toBeVisible();

  await page.getByRole("button", { name: "Meny" }).click();
  const menu = page.locator("#mobile-menu");
  await expect(menu.getByRole("button", { name: /^Om Julia/ })).toBeVisible();
  await menu.getByRole("button", { name: "Stäng", exact: true }).click();

  await page.locator("#experience").scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: "Förtroende som betyder något." })).toBeVisible();

  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.getByRole("link", { name: "Ring Julia" })).toHaveAttribute("href", "tel:+46708638879");
  await expect(page.getByRole("link", { name: "Skicka e-post" })).toHaveAttribute(
    "href",
    "mailto:julia.stille@skandiamaklarna.se"
  );

  expect(errors).toEqual([]);
});
