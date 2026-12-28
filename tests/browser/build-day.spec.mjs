import { test, expect } from "./helpers.mjs";

const CHECKS = [
  "Which build",
  "Who is coming",
  "The shopping trip",
  "Dry-fit first",
  "Cure and check",
  "Keep the notes",
];

test("FR-033: build-day sheet is blank, printable, and not a cut list", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("link", { name: "Open the build-day sheet" }).click();
  await expect(page).toHaveURL(/\/plans\/001-shelter-cot\/build-day\/$/);

  const status = page.locator("#step-status");
  const next = page.locator("#next");
  const back = page.locator("#prev");
  await expect(back).toBeDisabled();
  const lede = page.locator(".lede");
  await expect(lede).toContainText("not a cut list");
  await expect(lede).toContainText("sets no store price");
  await expect(lede).toContainText("no weight rating");
  await expect(lede).toContainText("has not been build-tested");
  await expect(page.locator("form, input, textarea")).toHaveCount(0);
  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toMatch(/26\s*1\/2|24\s*1\/2|26½|24½/);
  expect(bodyText.toLowerCase()).not.toContain("$40");
  expect(bodyText.toLowerCase()).not.toContain("weight rating of");

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Check 2 of 6. Who is coming.");
  await back.click();
  await expect(status).toHaveText("Check 1 of 6. Which build.");

  for (const [n, name] of CHECKS.entries()) {
    await expect(status).toHaveText(`Check ${n + 1} of 6. ${name}.`);
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
    expect(await page.locator("#steps li").nth(n).locator("svg path, svg line, svg rect, svg circle").count()).toBeGreaterThan(0);
    if (n < CHECKS.length - 1) {
      await expect(next).toHaveText("Next");
      await next.click();
    }
  }

  await expect(next).toHaveText("Start over");
  await expect(page.getByText("This page sets no price.")).toBeAttached();
  await expect(page.getByText("This page sets no weight rating.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("Cure and check");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the notes");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("Cure and check");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Check 1 of 6. Which build.");
  await expect(back).toBeDisabled();

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Check 1 of 6. Which build.");

  const print = page.getByRole("button", { name: "Print build-day sheet" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Build-day sheet" })).toBeVisible();
  await expect(lede).toBeVisible();
  await expect(lede).toContainText("not a cut list");
  for (const name of CHECKS) {
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  }
  await expect(page.locator(".blank").first()).toBeVisible();
  await expect(page.locator(".blank").first()).toHaveCSS("color", "rgb(0, 0, 0)");
  await expect(print).toBeHidden();
  await expect(page.locator(".top")).toBeHidden();
  await expect(page.locator(".st-nav")).toBeHidden();
  expect(errors).toEqual([]);
});
