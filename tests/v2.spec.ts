import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("v2 home renders with working gallery, seating tabs, FAQ and enquiry dialog", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/v2");
  await expect(page).toHaveTitle(/Food Planks/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Gather round.");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBeTruthy();
  await expect(page.locator(".v2-hero-actions a").first()).toHaveAttribute("href", /^tel:/);

  await page.getByRole("button", { name: "Spaces", exact: true }).click();
  await expect(page.locator(".v2-gallery-item")).toHaveCount(4);
  await page.locator(".v2-gallery-item").first().click();
  await expect(page.locator("dialog.v2-lightbox")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog.v2-lightbox")).toBeHidden();

  await page.getByRole("button", { name: "Hut seating", exact: true }).click();
  await expect(page.locator(".v2-seating-title")).toHaveText("Hut seating");

  await page.getByRole("button", { name: /Where is Food Planks/ }).click();

  await page.getByRole("button", { name: "Enquire about this space" }).click();
  const dialog = page.locator("dialog.v2-dialog[open]");
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Full name").fill("Test Guest");
  await dialog.getByLabel("Phone number").fill("+91 90000 00000");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open menu" }).click();
    const drawer = page.locator("dialog.v2-drawer");
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/v2\/about$/);
  } else {
    await page.getByRole("link", { name: "The Menu" }).first().click();
    await expect(page).toHaveURL(/\/v2\/menu$/);
    await page.getByRole("button", { name: "Non-vegetarian" }).click();
    await expect(page.getByText("₹1050")).toBeVisible();
  }

  expect(errors).toEqual([]);
});

test("v2 banquet showcase filters, opens summaries and is linked from home", async ({ page }) => {
  await page.goto("/v2");
  await expect(page.locator(".v2-feast .v2-showcase-card")).toHaveCount(3);
  await page.getByRole("link", { name: "All banquet menus" }).click();
  await expect(page).toHaveURL(/\/v2\/banquet$/);
  await expect(page.locator(".v2-showcase-card")).toHaveCount(6);

  await page.getByRole("button", { name: "Non-vegetarian", exact: true }).click();
  await expect(page.locator(".v2-showcase-card")).toHaveCount(3);

  await page.locator(".v2-showcase-more").first().click();
  const dialog = page.locator("dialog.v2-showcase-dialog[open]");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("Non-vegetarian banquet");
  await dialog.getByRole("button", { name: "Close banquet summary" }).click();
  await expect(dialog).toBeHidden();
});

test("v2 pages pass basic accessibility checks", async ({ page }) => {
  for (const path of ["/v2", "/v2/about", "/v2/menu", "/v2/media", "/v2/banquet"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations, path).toEqual([]);
  }
});
