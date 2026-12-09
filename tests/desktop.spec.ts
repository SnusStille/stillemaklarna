import { test, expect } from "@playwright/test";

/* Runs under the desktop-chromium project (1280x800, configured in
   playwright.config.ts). Deliberately does not assert the scroll-scrub
   video-frame position or the canvas-based scene-tint sampling — both
   depend on real video decode/paint timing, a known flake source in
   headless CI Chromium (CI runners also commonly trip the "low tier"
   cores<=4 threshold, so don't assume a specific video rendition either).
   This is a light structural pass only. */

test("loads the pinned walkthrough shell without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  await expect(page).toHaveTitle(/Julia Stille/);
  await expect(page.locator("main#top video")).toHaveAttribute(
    "src",
    /walkthrough(-720)?\.mp4$/
  );

  const nav = page.locator("header nav");
  await expect(nav.getByRole("button", { name: "Om Julia", exact: true })).toBeVisible();
  await expect(nav.getByRole("button", { name: "Omdömen", exact: true })).toBeVisible();
  await expect(nav.getByRole("button", { name: "Kontakt", exact: true })).toBeVisible();

  expect(errors).toEqual([]);
});

test("includes Julia's introduction in the initial HTML response", async ({ request }) => {
  const response = await request.get("/");
  const html = await response.text();

  expect(response.ok()).toBeTruthy();
  expect(html).toMatch(/<h1[^>]*>Julia Stille<\/h1>/);
  expect(html).toContain("Fastighetsmäklare i Helsingborg");
  expect(html).toContain("Engagemang, trygghet och ett personligt bemötande");
  expect(html).toContain('property="og:image"');

  const imageResponse = await request.get("/opengraph-image");
  expect(imageResponse.ok()).toBeTruthy();
  expect(imageResponse.headers()["content-type"]).toContain("image/png");
});
