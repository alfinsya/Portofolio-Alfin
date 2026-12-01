import { expect, test } from "@playwright/test";
import { projects } from "../src/data/projects";

test("language toggle translates content and demos, persists across reloads and project navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Switch to Indonesian", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.locator(".hero-tagline")).toContainText(
    "Membangun software yang berguna",
  );
  await expect(page.locator(".desktop-nav")).toContainText("Karya");
  await expect(page.locator("#about .about-description")).toContainText(
    "Saya menempuh studi",
  );
  await expect(page.locator(".project-card").first()).toContainText(
    "Meningkatkan keandalan alur kerja analitik",
  );
  const toolkit = page.locator(".skill-detail").nth(2);
  await expect(toolkit.locator(".toolkit-open-label")).toHaveText(
    "Lihat toolkit",
  );
  await toolkit.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(toolkit).toHaveAttribute("open", "");
  await expect(toolkit.locator(".skill-content")).toContainText(
    "Mengeksplorasi data",
  );
  await expect(toolkit.locator(".skill-content")).toContainText("SQL");
  await page.getByRole("tab", { name: "Pembelajaran 07" }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Pembelajaran tentang generative AI",
  );
  await page.getByRole("button", { name: "Gunakan tema terang" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page
    .getByRole("link", {
      name: "Jelajahi AI Insight Builder — Structured Data Analysis Workflow",
      exact: true,
    })
    .click();
  await expect(page.locator(".case-prose")).toContainText(
    "Ruang kerja bertahap yang dikembangkan secara lokal",
  );
  await expect(page.locator(".workflow-demo")).toContainText(
    "Langkah untuk menjawabnya",
  );
  await page.getByRole("button", { name: /Tentukan KPI/ }).click();
  await expect(page.locator(".workflow-description")).toContainText(
    "Berikan definisi dan konteks",
  );
  await page.getByRole("link", { name: "KEMBALI KE KARYA PILIHAN" }).click();
  await expect(page.locator(".hero-tagline")).toContainText(
    "Membangun software",
  );
  await page
    .getByRole("button", { name: "Switch to English", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator(".hero-tagline")).toContainText(
    "Building practical software",
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("back to top scrolls home to zero and returns from a project to the home hero", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator("footer").scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(1000);
  await page.getByRole("link", { name: "BACK TO TOP", exact: true }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThanOrEqual(2);
  await expect(page).toHaveURL(/\/#top$/);
  await page.goto("/work/fire-prediction-hdbms");
  await page.locator("footer").scrollIntoViewIfNeeded();
  await page.getByRole("link", { name: "BACK TO TOP", exact: true }).click();
  await expect(page).toHaveURL(/\/#top$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThanOrEqual(2);
  await expect(page.locator(".hero-name")).toBeInViewport();
});

test("fire prediction case describes HDBMS and robustness without invented metrics", async ({
  page,
}) => {
  await page.goto("/work/fire-prediction-hdbms");
  await expect(page.locator("h1")).toContainText("HDBMS Approach");
  for (const model of [
    "Random Forest",
    "Logistic Regression",
    "SVC",
    "Decision Tree",
    "Gaussian Naive Bayes",
  ]) {
    await expect(page.locator(".case-tool-list")).toContainText(model);
  }
  await expect(page.locator(".case-prose")).toContainText("ThingSpeak");
  await expect(page.locator(".case-prose")).toContainText("Gaussian noise");
  await expect(page.locator(".case-documentation")).toContainText(
    "No accuracy figure",
  );
  await expect(page.locator('a[href*="/edit/"]')).toHaveCount(0);
});

test("Indonesian pages fit mobile, tablet and desktop screens", async ({
  page,
  context,
}) => {
  test.setTimeout(240000);
  await context.addCookies([
    { name: "portfolio-language", value: "id", url: "http://127.0.0.1:3100" },
  ]);
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    for (const route of [
      "/",
      ...projects.map((project) => `/work/${project.id}`),
    ]) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("html")).toHaveAttribute("lang", "id");
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        `${route} at ${width}px`,
      ).toBeLessThanOrEqual(width);
    }
  }
  await page.goto("/");
  await page.screenshot({ path: "test-results/hero-id-desktop.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "test-results/hero-id-mobile.png" });
  await page
    .locator("#expertise")
    .screenshot({ path: "test-results/toolkit-id-mobile.png" });
});
