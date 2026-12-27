import { test, expect } from "./helpers.mjs";

const NOTES = [
  "Who is in the room",
  "First run, start to receipt",
  "Delay, retry, and a refused receipt",
  "Compare with the real process",
  "Where the preview breaks down",
  "Keep the notes",
];

const FORBIDDEN = [
  "required field list",
  "must collect",
  "always confirm",
  "babylon",
  "petpoint",
  "chameleon",
  "localStorage",
];

test("FR-032: dispatch review notes are blank, printable, and not a case record", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("link", { name: "Open the dispatch review notes" }).click();
  await expect(page).toHaveURL(/\/software\/review\/$/);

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
  await expect(lede).toContainText("does not store a call");
  const bodyText = await page.locator("body").innerText();
  const lower = bodyText.toLowerCase();
  for (const word of FORBIDDEN) {
    expect(lower).not.toContain(word);
  }
  await expect(page.locator("form, input, textarea")).toHaveCount(0);

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Note 2 of 6. First run, start to receipt.");
  await back.click();
  await expect(status).toHaveText("Note 1 of 6. Who is in the room.");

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
  await expect(page.getByText("This page names no required field.")).toBeAttached();
  await expect(page.getByText("This page sets no custody rule.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("Where the preview breaks down");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the notes");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("Where the preview breaks down");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Note 1 of 6. Who is in the room.");
  await expect(back).toBeDisabled();

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Note 1 of 6. Who is in the room.");

  const print = page.getByRole("button", { name: "Print review notes" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Review notes" })).toBeVisible();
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
