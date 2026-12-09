import { test, expect } from "./helpers.mjs";

const CHECKS = [
  "Which update",
  "The money",
  "What is built",
  "Photos to take",
  "The caption",
  "Keep the paper",
];

test("FR-019: donor update sheet has blank stats, photo limits, and a print layout", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/shelters/");
  await page.locator("#fundraising-starter").getByRole("link", { name: "Open the donor update sheet" }).click();
  await expect(page).toHaveURL(/\/shelters\/donor-update\/$/);

  const status = page.locator("#step-status");
  const next = page.locator("#next");
  const back = page.locator("#prev");
  await expect(back).toBeDisabled();
  await expect(page.getByText("no sample dollar amounts")).toBeVisible();
  await expect(page.getByText("$")).toHaveCount(0);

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
  await expect(page.getByText("Do not photograph a person's face, a collar tag, microchip paperwork, or a case file.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("The caption");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the paper");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("The caption");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Check 1 of 6. Which update.");
  await expect(back).toBeDisabled();

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Check 1 of 6. Which update.");

  const print = page.getByRole("button", { name: "Print donor update" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Donor update" })).toBeVisible();
  await expect(page.getByText("no sample dollar amounts")).toBeVisible();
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
