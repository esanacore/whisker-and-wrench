import { test, expect } from "./helpers.mjs";

const NOTES = [
  "Which visit",
  "What was already known",
  "What the officer already does",
  "What not to write down",
  "Who already gets told",
  "Keep the notes",
];

const FORBIDDEN = [
  "babylon",
  "must photograph",
  "must scan",
  "required photo",
  "scan the chip",
  "always take custody",
  "maple park",
];

test("FR-034: field visit notes are blank, printable, and not a case record", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("link", { name: "Open the field visit notes" }).click();
  await expect(page).toHaveURL(/\/software\/field-visit\/$/);

  const status = page.locator("#step-status");
  const next = page.locator("#next");
  const back = page.locator("#prev");
  await expect(back).toBeDisabled();
  const lede = page.locator(".lede");
  await expect(lede).toContainText("not a case record");
  await expect(lede).toContainText("not a dispatch procedure");
  await expect(lede).toContainText("sets no required field");
  await expect(lede).toContainText("no custody rule");
  await expect(lede).toContainText("no receiving location");
  const bodyText = await page.locator("body").innerText();
  const lower = bodyText.toLowerCase();
  for (const word of FORBIDDEN) {
    expect(lower).not.toContain(word);
  }
  await expect(page.locator("form, input, textarea")).toHaveCount(0);

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Note 2 of 6. What was already known.");
  await back.click();
  await expect(status).toHaveText("Note 1 of 6. Which visit.");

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
  await expect(page.getByText("This page sets no required field.")).toBeAttached();
  await expect(page.getByText("This page sets no custody rule and no receiving location.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("Who already gets told");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the notes");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("Who already gets told");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Note 1 of 6. Which visit.");
  await expect(back).toBeDisabled();

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Note 1 of 6. Which visit.");

  const print = page.getByRole("button", { name: "Print field visit notes" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Field visit notes" })).toBeVisible();
  await expect(lede).toBeVisible();
  await expect(lede).toContainText("not a case record");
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
