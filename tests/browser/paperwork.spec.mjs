import { test, expect } from "./helpers.mjs";

const CHECKS = [
  "Which adoption",
  "Papers that go home",
  "What to bring",
  "Who signs",
  "What to say out loud",
  "Keep the paper",
];

test("FR-021: adoption paperwork sheet is blank, printable, and not a contract", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("link", { name: "Open the adoption paperwork sheet" }).click();
  await expect(page).toHaveURL(/\/adopters\/paperwork\/$/);

  const status = page.locator("#step-status");
  const next = page.locator("#next");
  const back = page.locator("#prev");
  await expect(back).toBeDisabled();
  await expect(page.locator(".lede")).toContainText("not an adoption contract");
  await expect(page.locator(".lede")).toContainText("no sample fee");
  await expect(page.getByText("$")).toHaveCount(0);

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Check 2 of 6. Papers that go home.");
  await back.click();
  await expect(status).toHaveText("Check 1 of 6. Which adoption.");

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
  await expect(page.getByText("Do not name a medicine, a dose, or a product.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("What to say out loud");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the paper");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("What to say out loud");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Check 1 of 6. Which adoption.");
  await expect(back).toBeDisabled();

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Check 1 of 6. Which adoption.");

  const print = page.getByRole("button", { name: "Print paperwork sheet" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Adoption paperwork" })).toBeVisible();
  await expect(page.getByText("not an adoption contract")).toBeVisible();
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
