import { test, expect } from "./helpers.mjs";

const NOTES = [
  "Who mentioned it",
  "What they already said",
  "What they sent home",
  "What not to write down",
  "Who to ask first",
  "Keep the notes",
];

const FORBIDDEN = [
  "purina",
  "hills",
  "royal canin",
  "iams",
  "pedigree",
  "blue buffalo",
  "science diet",
  "kibble",
  "calorie",
  "kcal",
  "twice a day",
  "1 cup",
  "2 cups",
  "ounces",
  "grams",
];

test("FR-029: food notes are blank, printable, and not a feeding plan", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("link", { name: "Open the food notes" }).click();
  await expect(page).toHaveURL(/\/adopters\/food\/$/);

  const status = page.locator("#step-status");
  const next = page.locator("#next");
  const back = page.locator("#prev");
  await expect(back).toBeDisabled();
  const lede = page.locator(".lede");
  await expect(lede).toContainText("not a feeding plan");
  await expect(lede).toContainText("not veterinary advice");
  await expect(lede).toContainText("names no food");
  await expect(lede).toContainText("sets no amount");
  await expect(lede).toContainText("sets no schedule");
  await expect(lede).toContainText("does not tell you to change food");
  const bodyText = await page.locator("body").innerText();
  const lower = bodyText.toLowerCase();
  for (const word of FORBIDDEN) {
    expect(lower).not.toContain(word);
  }
  await expect(page.locator("form, input, textarea")).toHaveCount(0);

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Note 2 of 6. What they already said.");
  await back.click();
  await expect(status).toHaveText("Note 1 of 6. Who mentioned it.");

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
  await expect(page.getByText("This page names no food.")).toBeAttached();
  await expect(page.getByText("This page sets no amount and no schedule.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("Who to ask first");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the notes");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("Who to ask first");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Note 1 of 6. Who mentioned it.");
  await expect(back).toBeDisabled();

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Note 1 of 6. Who mentioned it.");

  const print = page.getByRole("button", { name: "Print food notes" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Food notes" })).toBeVisible();
  await expect(lede).toBeVisible();
  await expect(lede).toContainText("not a feeding plan");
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
