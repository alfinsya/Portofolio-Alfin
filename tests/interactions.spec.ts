import { expect, test } from "@playwright/test";

test("hero shows an unobstructed transparent portrait and About retains its frame", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const photo = page.locator(".portrait-hero img");
    await expect(photo).toBeVisible();
    await expect
      .poll(() =>
        photo.evaluate(
          (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
        ),
      )
      .toBe(true);
    const bounds = await photo.boundingBox();
    expect(bounds!.height).toBeGreaterThan(250);
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(viewport.height);
    await expect(page.locator(".hero-network")).toHaveCount(0);
    await expect(
      page.locator(
        ".portrait-hero .portrait-grain, .portrait-hero .portrait-registration",
      ),
    ).toHaveCount(0);
    await expect(page.locator(".portrait-hero .portrait-image-wrap")).toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0)",
    );
    await expect(page.locator("#about .portrait-registration")).toHaveCount(2);
    await expect(page.locator("header")).not.toContainText("Alfin Syawalan");
    await expect(page.locator("footer")).not.toContainText("Alfin Syawalan");
  }
});

test("each concept preview exposes working, labeled controls", async ({
  page,
}) => {
  await page.goto("/");
  const web = page.locator(".project-card-web");
  await web.getByRole("button", { name: "Tue", exact: true }).click();
  await expect(web.locator(".demo-readout")).toContainText("42");
  await expect(web.locator(".chart-tooltip")).toContainText("Tue / 42");
  await web.getByRole("button", { name: "User journey", exact: true }).click();
  await expect(web.locator(".demo-readout")).toContainText(
    "CONCEPTUAL JOURNEY",
  );

  const mona = page.locator(".project-card-mona");
  await mona.getByRole("button", { name: "Telegram", exact: true }).click();
  await expect(mona.locator(".demo-explanation")).toContainText(
    "Telegram interactions",
  );

  const ai = page.locator(".project-card-ai");
  await ai.getByRole("button", { name: /Define KPIs/ }).click();
  await expect(ai.locator(".workflow-description")).toContainText("STEP 04");
  await ai.getByRole("button", { name: "Play workflow" }).click();
  await expect(ai.locator(".workflow-description")).toContainText("STEP 05");
  await ai.getByRole("button", { name: "Pause workflow" }).click();

  await expect(page.locator(".project-card")).toHaveCount(9);
  await expect(
    page
      .locator(".project-visual")
      .getByText("ILLUSTRATIVE DEMO", { exact: true }),
  ).toHaveCount(9);
  const engineering = page.locator(
    '[data-project-id="web-analytics-engineering"]',
  );
  await engineering
    .getByRole("button", { name: /Investigate the system/ })
    .click();
  await expect(engineering.locator(".process-readout")).toContainText(
    "Traced data-source configuration",
  );
  await page.goto("/work/voice-of-customer");
  await page.getByRole("button", { name: "Negative", exact: true }).click();
  await expect(page.locator(".keyword-cloud")).toContainText("friction");
  await expect(page.locator(".sentiment-feedback")).toContainText(
    "NOT A CUSTOMER RECORD",
  );
  await expect(page.locator(".sentiment-feedback")).toContainText(
    "longer than expected",
  );
});

test("touch controls, skill disclosure, and contact anchor remain usable", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  try {
    await page.goto("/");
    const details = page.locator(".skill-detail").first();
    await expect(details).not.toHaveAttribute("open", "");
    await details.locator("summary").tap();
    await expect(details).toHaveAttribute("open", "");
    await expect(details.locator(".toolkit-close-label")).toBeVisible();
    await details.locator("summary").tap();
    await expect(details).not.toHaveAttribute("open", "");
    await page.goto("/work/voice-of-customer");
    const neutral = page.getByRole("button", { name: "Neutral", exact: true });
    await neutral.tap();
    await expect(neutral).toHaveAttribute("aria-pressed", "true");
    await page.goto("/#contact");
    await expect(
      page.getByRole("link", { name: "Send Alfin an email" }),
    ).toHaveAttribute("href", "mailto:alfinsyawalan086@gmail.com");
    await expect(page.locator(".preview-cursor")).not.toBeVisible();
  } finally {
    await context.close();
  }
});

test("motion, pointer response and page transitions work without console warnings", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const issues: string[] = [];
  page.on("pageerror", (error) => issues.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      issues.push(message.text());
  });
  await page.goto("/");
  await expect(page.locator("[data-name-char]").first()).toHaveCSS(
    "transform",
    "matrix(1, 0, 0, 1, 0, 0)",
  );
  const surface = page.locator(".hero-portrait-surface");
  const box = await surface.boundingBox();
  await page.mouse.move(box!.x + box!.width * 0.8, box!.y + box!.height * 0.15);
  await expect
    .poll(() =>
      surface.evaluate((element) =>
        element.style.getPropertyValue("--pointer-x"),
      ),
    )
    .not.toBe("");
  const link = page.getByRole("link", {
    name: "Explore Web Analytics User Activity & Product Monitoring Dashboard",
    exact: true,
  });
  await link.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Web Analytics User Activity & Product Monitoring Dashboard",
  );
  await expect(page.locator(".case-title")).toHaveCSS("opacity", "1");
  await expect(page.locator(".workflow-demo")).toHaveCount(0);
  expect(issues).toEqual([]);
});
