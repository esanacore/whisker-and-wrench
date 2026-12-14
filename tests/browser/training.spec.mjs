import { test, expect } from "./helpers.mjs";

const NOTES = [
  "Who knows this animal",
  "What they already do",
  "What to practice first",
  "What to leave alone",
  "Who to ask",
  "Keep the notes",
];

test("FR-022: training notes are blank, printable, and not a program", async ({ page, errors }) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("link", { name: "Open the training notes" }).click();
  await expect(page).toHaveURL(/\/adopters\/training\/$/);

  const status = page.locator("#step-status");
  const next = page.locator("#next");
  const back = page.locator("#prev");
  await expect(back).toBeDisabled();
  await expect(page.locator(".lede")).toContainText("not a training program");
  await expect(page.locator(".lede")).toContainText("no session length");
  await expect(page.locator(".lede")).toContainText("does not require a class");
  const bodyText = await page.locator("body").innerText();
  for (const word of ["clicker", "prong", "shock", "alpha"]) {
    expect(bodyText.toLowerCase()).not.toContain(word);
  }

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Note 2 of 6. What they already do.");
  await back.click();
  await expect(status).toHaveText("Note 1 of 6. Who knows this animal.");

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
  await expect(page.getByText("This page names no method and no tool.")).toBeAttached();
  await expect(page.getByText("Do not invent a number of minutes.")).toBeAttached();
  await expect(page.locator("#dots button")).toHaveCount(6);
  await back.click();
  await expect(status).toContainText("Who to ask");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Keep the notes");
  await page.keyboard.press("ArrowLeft");
  await expect(status).toContainText("Who to ask");
  await next.click();
  await next.click();
  await expect(status).toHaveText("Note 1 of 6. Who knows this animal.");
  await expect(back).toBeDisabled();

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);

  await page.reload();
  await expect(page.locator("#step-status")).toHaveText("Note 1 of 6. Who knows this animal.");

  const print = page.getByRole("button", { name: "Print training notes" });
  await print.click();
  await expect(page.locator("body")).toHaveAttribute("data-print-requested", "");

  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Training notes" })).toBeVisible();
  await expect(page.locator(".lede")).toBeVisible();
  await expect(page.locator(".lede")).toContainText("not a training program");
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
