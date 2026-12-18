import { test, expect } from "@playwright/test";


test("loads the house tour without console errors", async ({ page }) => {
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

test("browses rooms and switches guides without downloading the film", async ({ page }) => {
  const filmRequests: string[] = [];
  page.on("request", r => { if (r.url().endsWith(".mp4")) filmRequests.push(r.url()); });
  await page.goto("/");
  await page.getByRole("button", { name: "Nästa bild" }).click();
  await expect(page.getByRole("button", {name: "Visa entré"})).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("button", {name: "Visa fasad"})).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", {name:"Köpa",exact:true}).click();
  await expect(page.getByText("Hitta hem på dina villkor.")).toBeVisible();
  expect(filmRequests).toEqual([]);
});
