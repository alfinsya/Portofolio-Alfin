import { expect, test } from "@playwright/test";
import { projects } from "../src/data/projects";

test("both locales and every project work on a plain static HTTP server", async ({ request }) => {
  for (const [prefix, language] of [["", "en"], ["/id", "id"]]) {
    for (const route of ["/", ...projects.map((project) => `/work/${project.id}/`)]) {
      const response = await request.get(`${prefix}${route}`);
      expect(response.status(), `${prefix}${route}`).toBe(200);
      expect(response.headers()["content-type"]).toContain("text/html");
      const html = await response.text();
      expect(html).toContain(`<html lang="${language}"`);
      expect(html).not.toContain("/_next/image?");
      expect(html).not.toContain("<h1>Index of");
      expect(html).not.toContain("http://localhost:3000");
      expect(html).toContain(`https://alfinsyawalan.jabarinfo.id${prefix}${route}`);
    }
    const image = await request.get(`${prefix}/opengraph-image.png`);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/png");
  }
  expect((await request.get("/work/not-a-project/")).status()).toBe(404);
});

test("static language switching preserves route, hash, theme and persisted preference", async ({ page }) => {
  const errors: string[] = [];
  const failed: string[] = [];
  const mutations: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
  });
  page.on("request", (request) => {
    if (!["GET", "HEAD"].includes(request.method())) mutations.push(request.method() + " " + request.url());
  });
  await page.goto("/");
  await expect(page.locator(".hero-name")).toBeVisible();
  await expect.poll(() => page.locator(".portrait-photo").first().evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Switch to Indonesian", exact: true }).click();
  await expect(page).toHaveURL(/\/id\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.locator(".hero-tagline")).toContainText("Membangun software yang berguna");
  await page.getByRole("button", { name: "Gunakan tema terang" }).click();
  await page.locator('[data-project-id="ai-insight-builder"] .project-open').click();
  await expect(page).toHaveURL(/\/id\/work\/ai-insight-builder\/$/);
  await expect(page.locator(".case-prose")).toContainText("Ruang kerja bertahap yang dikembangkan secara lokal");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await page.evaluate(() => { location.hash = "static-language-check"; });
  await page.getByRole("button", { name: "Switch to English", exact: true }).click();
  await expect(page).toHaveURL(/\/work\/ai-insight-builder\/#static-language-check$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to Indonesian", exact: true }).click();
  await page.goto("/");
  await expect(page).toHaveURL(/\/id\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  expect(mutations).toEqual([]);
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
  await page.screenshot({ path: "test-results/cpanel-desktop-id.png" });
});

test("mobile static home keeps its menu, filters and portrait functional", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation menu" });
  await toggle.click();
  const menu = page.getByRole("dialog", { name: "Navigation menu" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "01 Work" }).click();
  await expect(menu).not.toBeVisible();
  await expect(page).toHaveURL(/\/#work$/);
  const filter = page.locator(".work-filters button").nth(1);
  await filter.click();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".project-card").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.goto("/");
  await expect.poll(() => page.locator(".portrait-photo").first().evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.screenshot({ path: "test-results/cpanel-mobile-en.png" });
});
