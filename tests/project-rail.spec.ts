import { expect, test } from "@playwright/test";

test("project rails scroll sideways, reset after filtering, and keep the page contained", async ({
  page,
}) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/#work");
    await page
      .getByRole("group", { name: "Filter projects" })
      .getByRole("button", { name: "All", exact: true })
      .click();
    const featured = page.getByRole("region", {
      name: "Featured projects",
      exact: true,
    });
    const previous = page.getByRole("button", {
      name: "Previous projects — Featured projects",
      exact: true,
    });
    const next = page.getByRole("button", {
      name: "Next projects — Featured projects",
      exact: true,
    });
    await expect(previous).toBeDisabled();
    expect(
      await featured.evaluate(
        (element) => element.scrollWidth > element.clientWidth,
      ),
    ).toBe(true);
    const first = page.locator(".project-card").first();
    const second = page.locator(".project-card").nth(1);
    const firstBox = await first.boundingBox();
    const secondBox = await second.boundingBox();
    expect(Math.abs(firstBox!.y - secondBox!.y)).toBeLessThan(2);
    expect(secondBox!.x).toBeGreaterThan(firstBox!.x);
    await next.click();
    await expect
      .poll(() => featured.evaluate((element) => element.scrollLeft))
      .toBeGreaterThan(100);
    await expect(previous).toBeEnabled();
    await previous.click();
    await expect
      .poll(() => featured.evaluate((element) => element.scrollLeft))
      .toBeLessThanOrEqual(2);
    await featured.focus();
    await page.keyboard.press("ArrowRight");
    await expect
      .poll(() => featured.evaluate((element) => element.scrollLeft))
      .toBeGreaterThan(0);
    await page
      .getByRole("group", { name: "Filter projects" })
      .getByRole("button", { name: "Software Engineering", exact: true })
      .click();
    await expect(featured.locator(".project-card")).toHaveCount(4);
    await expect
      .poll(() => featured.evaluate((element) => element.scrollLeft))
      .toBeLessThanOrEqual(2);
    await expect(
      page.getByRole("button", {
        name: "Next projects — Supporting projects",
        exact: true,
      }),
    ).toBeDisabled();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

test("the last project and supporting projects remain reachable in Indonesian", async ({
  page,
}) => {
  await page.goto("/#work");
  await page.getByRole("button", { name: "Switch to Indonesian" }).click();
  const rail = page.getByRole("region", { name: "Proyek utama", exact: true });
  await expect(rail).toBeVisible();
  await rail.evaluate((element) => {
    element.scrollLeft = element.scrollWidth;
  });
  const next = page.getByRole("button", {
    name: "Proyek berikutnya — Proyek utama",
    exact: true,
  });
  await expect(next).toBeDisabled();
  await rail
    .getByRole("link", { name: /Jelajahi Real-Time Fire Prediction System/ })
    .click();
  await expect(page).toHaveURL(/\/work\/fire-prediction-hdbms$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await page.getByRole("link", { name: "KEMBALI KE KARYA PILIHAN" }).click();
  const supporting = page.getByRole("region", {
    name: "Proyek pendukung",
    exact: true,
  });
  await supporting.evaluate((element) => {
    element.scrollLeft = element.scrollWidth;
  });
  await supporting.getByRole("link", { name: /Java To-Do App/ }).click();
  await expect(page).toHaveURL(/\/work\/java-to-do-app$/);
});
