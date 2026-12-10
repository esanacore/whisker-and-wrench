import { test, expect } from "./helpers.mjs";

const CHECKS = [
  "Which spot",
  "The floor",
  "Overhead",
  "Compare to the draft",
  "If it does not fit",
  "Keep the paper",
];

test("FR-020: medium cot size check has no cut list and prints blank lines", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/plans/");
  await expect(page.getByRole("link", { name: "Size check" })).toHaveAttribute("href", "/plans/001-shelter-cot/size/");

  await page.goto("/plans/001-shelter-cot/");
  await page.getByRole("link", { name: "Check whether this footprint fits" }).click();
  await expect(page).toHaveURL(/\/plans\/001-shelter-cot\/size\/$/);
  // The guide saves its step. The size check must not add a key of its own.
  const storedBefore = await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)].sort());

  const status = page.locator("#step-status");
  const next = page.locator("#next");
  const back = page.locator("#prev");
  await expect(back).toBeDisabled();
  await expect(page.getByText("no pipe length, no fabric size, and no weight rating")).toBeVisible();
  const text = await page.locator("main").innerText();
  for (const banned of ["37", "1/2", "5½", "$", "pound"]) {
    expect(text, `page should not publish "${banned}"`).not.toContain(banned);
  }

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Check 2 of 6. The floor.");
  await back.click();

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
  await expect(page.getByText("Leave the B, C, and fabric lines blank.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("If it does not fit");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the paper");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("If it does not fit");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Check 1 of 6. Which spot.");
  await expect(back).toBeDisabled();

  const storedAfter = await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)].sort());
  expect(storedAfter).toEqual(storedBefore);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Check 1 of 6. Which spot.");

  const print = page.getByRole("button", { name: "Print size check" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Size check" })).toBeVisible();
  await expect(page.getByText("no pipe length, no fabric size, and no weight rating")).toBeVisible();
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
