import { test, expect } from "@playwright/test";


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

test("prepares a valuation request locally and allows edits", async ({ page }) => {
  await page.goto("/");
  const book = page.getByRole("button", { name: "Boka värdering" }).first();
  await book.click();
  const panel = page.getByRole("dialog");
  for (const name of ["Villa", "Båstad", "Längre fram", "Granska förfrågan"]) {
    await panel.getByRole("button", {name,exact:true}).click();
  }
  const link = panel.getByRole("link", {name:"Öppna mejl"});
  const url = new URL((await link.getAttribute("href"))!);
  expect(url.protocol).toBe("mailto:");
  expect(url.pathname).toBe("julia.stille@skandiamaklarna.se");
  expect(url.searchParams.get("body")).toMatch(/Villa.*Båstad.*Längre fram/s);
  await panel.getByText("Ändra svar").click();
  await expect(panel.getByText("Villa",{exact:true})).toHaveAttribute("aria-pressed","true");
  await page.keyboard.press("Escape");
  await expect(panel).not.toBeVisible();
  await expect(book).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
