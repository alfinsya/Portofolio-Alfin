import { expect, test } from "@playwright/test";

test("public identity, actual roles, photograph, and contact follow the supplied facts", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".profession")).toHaveText("SOFTWARE ENGINEER");
  await expect(page.locator(".hero-topline")).toContainText(
    "BANDUNG, INDONESIA",
  );
  await expect(page.locator(".portrait-hero img")).toHaveAttribute(
    "alt",
    /Alfin Syawalan wearing/,
  );
  await expect(page.locator(".portrait-hero img")).toHaveAttribute(
    "src",
    /fp(?:%20|%2520| )alfin\.[\w-]+\.png/,
  );
  await expect(page.locator(".timeline-entry")).toHaveCount(4);
  await expect(page.locator(".timeline-entry").first()).toContainText(
    "Project Manager Intern",
  );
  await expect(page.locator(".timeline-entry").nth(1)).toContainText(
    "IT Infrastructure & Digital Systems Intern",
  );
  const sections = await page
    .locator("main > section[id]")
    .evaluateAll((elements) => elements.map((element) => element.id));
  expect(sections).toEqual([
    "work",
    "about",
    "expertise",
    "experience",
    "recognition",
    "contact",
  ]);
  await expect(page.locator(".contact-channel")).toHaveCount(2);
  await expect(
    page.locator('.contact-channel[href^="mailto:"]'),
  ).toHaveAttribute("href", "mailto:alfinsyawalan086@gmail.com");
  await expect(
    page.locator('.contact-channel[href*="linkedin.com"]'),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/alfin-syawalan-9966a2294/",
  );
  await expect(page.getByRole("tab", { name: /Awards/ })).toHaveCount(0);
  const publicText = await page.locator("body").innerText();
  expect(publicText).not.toMatch(
    /Shopee|inDrive|AS\.|PLACEHOLDER PORTRAIT|Coming soon|Software Engineer Intern|82\.61%/i,
  );
});

test("project filters curate featured cards and supporting work without dead links", async ({
  page,
}) => {
  await page.goto("/#work");
  await expect(page.locator(".project-card")).toHaveCount(9);
  await expect(page.locator(".supporting-project")).toHaveCount(6);
  await expect(page.locator(".project-card").first()).toHaveAttribute(
    "data-project-id",
    "web-analytics-engineering",
  );
  const filters = page.getByRole("group", { name: "Filter projects" });
  await filters
    .getByRole("button", { name: "Software Engineering", exact: true })
    .click();
  await expect(page.locator(".project-card")).toHaveCount(4);
  await expect(page.locator(".supporting-project")).toHaveCount(1);
  await expect(page.locator(".supporting-project")).toContainText(
    "Java To-Do App",
  );
  await filters
    .getByRole("button", { name: "Embedded / Cloud", exact: true })
    .click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await expect(page.locator(".supporting-project")).toHaveCount(3);
  await expect(filters.getByRole("status")).toHaveText("4 PROJECTS");
  await filters.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(9);
  await page.goto("/work/ai-insight-builder");
  await expect(page.locator(".case-context")).toContainText(
    "Internal prototype",
  );
  await expect(page.locator(".workflow-steps button")).toHaveCount(8);
  await expect(page.locator(".case-documentation")).toContainText(
    "have not been verified",
  );
  await expect(
    page.getByRole("link", { name: "Live demo", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Repository", exact: true }),
  ).toHaveCount(0);
});
