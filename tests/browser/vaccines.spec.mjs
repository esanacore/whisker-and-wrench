import { test, expect } from "./helpers.mjs";

const NOTES = [
  "Which papers came home",
  "What the paper already says",
  "Microchip papers",
  "What a veterinarian should review",
  "Who to ask first",
  "Keep the paper",
];

const FORBIDDEN = [
  "rabies",
  "distemper",
  "parvo",
  "bordetella",
  "leptospirosis",
];

test("FR-027: vaccine papers notes are blank, printable, and not a medical record", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("link", { name: "Open the vaccine papers notes" }).click();
  await expect(page).toHaveURL(/\/adopters\/vaccines\/$/);

  const status = page.locator("#step-status");
  const next = page.locator("#next");
  const back = page.locator("#prev");
  await expect(back).toBeDisabled();
  const lede = page.locator(".lede");
  await expect(lede).toContainText("not a medical record");
  await expect(lede).toContainText("not veterinary advice");
  await expect(lede).toContainText("names no vaccine");
  await expect(lede).toContainText("sets no dose");
  await expect(lede).toContainText("sets no due date");
  await expect(lede).toContainText("does not tell you to vaccinate");
  const bodyText = await page.locator("body").innerText();
  const lower = bodyText.toLowerCase();
  for (const word of FORBIDDEN) {
    expect(lower).not.toContain(word);
  }
  await expect(page.locator("form, input, textarea")).toHaveCount(0);

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Note 2 of 6. What the paper already says.");
  await back.click();
  await expect(status).toHaveText("Note 1 of 6. Which papers came home.");

  for (const [n, name] of NOTES.entries()) {
    await expect(status).toHaveText(`Note ${n + 1} of 6. ${name}.`);
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
    expect(await page.locator("#steps li").nth(n).locator("svg path, svg line, svg rect, svg circle").count()).toBeGreaterThan(0);
    if (n < NOTES.length - 1) {
      await expect(next).toHaveText("Next");
      await next.click();
    }
  }

  await expect(next).toHaveText("Start over");
  await expect(page.getByText("This page names no vaccine.")).toBeAttached();
  await expect(page.getByText("This page sets no dose and sets no due date.")).toBeAttached();
  await expect(page.getByText("Do not write the chip number on this sheet.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("Who to ask first");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the paper");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("Who to ask first");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Note 1 of 6. Which papers came home.");
  await expect(back).toBeDisabled();

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Note 1 of 6. Which papers came home.");

  const print = page.getByRole("button", { name: "Print vaccine papers notes" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Vaccine papers" })).toBeVisible();
  await expect(lede).toBeVisible();
  await expect(lede).toContainText("not a medical record");
  for (const name of NOTES) {
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  }
  await expect(page.locator(".blank").first()).toBeVisible();
  await expect(page.locator(".blank").first()).toHaveCSS("color", "rgb(0, 0, 0)");
  await expect(print).toBeHidden();
  await expect(page.locator(".top")).toBeHidden();
  await expect(page.locator(".st-nav")).toBeHidden();
  expect(errors).toEqual([]);
});
