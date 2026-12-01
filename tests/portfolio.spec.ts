import { expect, test } from "@playwright/test";
import { projects } from "../src/data/projects";

test("home, case-study navigation, and next-project links work without runtime errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle(
    "Alfin Syawalan — Software Engineer | AI & Data Analytics",
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText("ALFIN");
  await page
    .getByRole("link", { name: "Explore my work", exact: true })
    .click();
  await expect(page).toHaveURL(/#work$/);
  await page
    .getByRole("link", {
      name: "Explore Web Analytics User Activity & Product Monitoring Dashboard",
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/\/work\/web-analytics$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Web Analytics User Activity & Product Monitoring Dashboard",
  );
  await expect(
    page.getByRole("heading", { name: "Outcomes & lessons learned" }),
  ).toBeVisible();
  await page
    .getByRole("link", {
      name: "KEEP EXPLORING / 08 Conversational AI Analytics",
    })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "MONA HI & MONA Prime Chatbot Performance Monitoring",
  );
  await page.getByRole("link", { name: "BACK TO SELECTED WORK" }).click();
  await expect(page).toHaveURL(/\/#work$/);
  expect(errors).toEqual([]);
});

test("mobile menu contains focus, closes with Escape, and follows section links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation menu" });
  await toggle.click();
  const menu = page.getByRole("dialog", { name: "Navigation menu" });
  await expect(menu).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Close navigation menu" }),
  ).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(menu.getByRole("link", { name: "06 Contact" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).not.toBeVisible();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole("link", { name: "01 Work" }).click();
  await expect(menu).not.toBeVisible();
  await expect(page).toHaveURL(/#work$/);
});

test("theme persists across reloads and keyboard tabs show the correct recognition state", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const certifications = page.getByRole("tab", { name: "Certifications 03" });
  await certifications.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Learning 07" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByRole("tabpanel")).toContainText("AI Class ASEAN");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Learning 07" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Google Cloud Skills Boost",
  );
  await page.keyboard.press("Home");
  await expect(certifications).toHaveAttribute("aria-selected", "true");
});

test("all pages fit mobile, tablet and desktop viewports; capture design previews", async ({
  page,
}) => {
  test.setTimeout(240000);
  const routes = ["/", ...projects.map((project) => `/work/${project.id}`)];
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `${route} at ${width}px`).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => ({
        width: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
      }));
      expect(
        overflow.documentWidth,
        `${route} overflows at ${width}px`,
      ).toBeLessThanOrEqual(overflow.width);
      await expect(page.locator("main h1")).toBeVisible();
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator(".hero-name")).toHaveCSS("opacity", "1");
  await expect(page.locator("#contact .contact-heading")).toHaveCSS(
    "opacity",
    "1",
  );
  await page.screenshot({
    path: "test-results/home-desktop-dark.png",
    fullPage: true,
  });
  await page.screenshot({ path: "test-results/hero-desktop.png" });
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.screenshot({
    path: "test-results/home-desktop-light.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "test-results/hero-mobile.png" });
  await page.screenshot({
    path: "test-results/home-mobile.png",
    fullPage: true,
  });
  await page.goto("/work/web-analytics");
  await page.screenshot({
    path: "test-results/project-mobile.png",
    fullPage: true,
  });
});

test("motion-enabled content remains visible after entrances and scrolling", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".hero-name")).toHaveCSS("opacity", "1");
  await page.locator("#work .section-heading").scrollIntoViewIfNeeded();
  await expect(page.locator("#work .section-heading")).toHaveCSS(
    "opacity",
    "1",
  );
  await page
    .getByRole("link", {
      name: "Explore AI Insight Builder — Structured Data Analysis Workflow",
      exact: true,
    })
    .click();
  await expect(page.locator(".case-title")).toHaveCSS("opacity", "1");
});

test("404, social preview and icon routes return the intended content", async ({
  page,
  request,
}) => {
  const missing = await page.goto("/work/not-a-project");
  expect(missing?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Lost in the code?" }),
  ).toBeVisible();
  const og = await request.get("/opengraph-image");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/png");
  const icon = await request.get("/icon.svg");
  expect(icon.status()).toBe(200);
  expect(await icon.text()).toContain("<svg");
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
});
