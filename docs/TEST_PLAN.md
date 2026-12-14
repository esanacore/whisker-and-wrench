# Test Plan

This document defines how this repository is tested, what coverage it targets, and where coverage gaps currently exist.

It is a living document. Update it whenever the test strategy, targets, or known gaps change.

## Test Strategy

Describe the testing approach for this repository using the standard pyramid:

- **Unit tests**: the internal link checker (`scripts/check_links.py`) has negative-case tests in `scripts/test_check_links.sh`.
- **Integration tests**: `scripts/test-site.sh` builds `dist/` from `site/` and `plans/`, validates every page with html-validate, and checks every internal link and `#anchor`.
- **End-to-end tests**: Playwright (`tests/browser/`, config in `playwright.config.mjs`) serves `dist/` with `scripts/serve-dist.mjs` and drives headless Chromium. `smoke.spec.mjs` clicks Next through all 11 Plan 001 steps (title and SVG drawing on each, Back, "Start over", no console errors) and checks every page has no sideways scroll at 375px. `a11y.spec.mjs` runs axe (WCAG 2.x A/AA plus best-practice rules) on every page in both light and dark color schemes and checks the stepper works from the keyboard. `dispatch-preview.spec.mjs` covers the fictional dispatch to intake walkthrough, keyboard activation, handoff visibility, restart and refresh. `dispatch-preview.spec.mjs` also covers repeat delays, custody, keyboard focus, retry and confirmed handoff at 375px. `shelter-resources.spec.mjs` checks the fundraising starter and the Plan 001 print action and print layout. The receipt, estimator and checklist regressions cover refusal and retry, input bounds, no calculator network calls, keyboard isolation, reset and print output. Requests to other hosts (Google Fonts) are stubbed so the tests don't need the network. CI also runs lychee against external links.
- **End-to-end tests**: Playwright (`tests/browser/`, config in `playwright.config.mjs`) serves `dist/` with `scripts/serve-dist.mjs` and drives headless Chromium. `smoke.spec.mjs` clicks Next through all 11 Plan 001 steps (title and SVG drawing on each, Back, "Start over", no console errors) and checks every page has no sideways scroll at 375px. `a11y.spec.mjs` runs axe (WCAG 2.x A/AA plus best-practice rules) on every page in both light and dark color schemes and checks the stepper works from the keyboard. `dispatch-preview.spec.mjs` covers the fictional dispatch to intake walkthrough, keyboard activation, handoff visibility, restart and refresh. `dispatch-preview.spec.mjs` also covers repeat delays, custody, keyboard focus, retry and confirmed handoff at 375px. `adopter-preview.spec.mjs` walks the fictional first-weeks checklist from the home page, including keyboard activation, the question list, restart, refresh and no browser storage, at 375px. `shelter-resources.spec.mjs` checks the fundraising starter and the Plan 001 print action and print layout. Requests to other hosts (Google Fonts) are stubbed so the tests don't need the network. CI also runs lychee against external links.
- **End-to-end tests**: Playwright (`tests/browser/`, config in `playwright.config.mjs`) serves `dist/` with `scripts/serve-dist.mjs` and drives headless Chromium. `smoke.spec.mjs` clicks Next through all 11 Plan 001 steps (title and SVG drawing on each, Back, "Start over", no console errors) and checks every page has no sideways scroll at 375px. `a11y.spec.mjs` runs axe (WCAG 2.x A/AA plus best-practice rules) on every page in both light and dark color schemes and checks the stepper works from the keyboard. `dispatch-preview.spec.mjs` covers the fictional dispatch to intake walkthrough, keyboard activation, handoff visibility, restart and refresh. `dispatch-preview.spec.mjs` also covers repeat delays, custody, keyboard focus, retry and confirmed handoff at 375px. `shelter-resources.spec.mjs` checks the fundraising starter and the Plan 001 print action and print layout. `kitty-cot.spec.mjs` walks every Plan 002 measurement, checks that the sheet has no pipe length and no browser storage, and checks the print layout. Requests to other hosts (Google Fonts) are stubbed so the tests don't need the network. CI also runs lychee against external links.
- **End-to-end tests**: Playwright (`tests/browser/`, config in `playwright.config.mjs`) serves `dist/` with `scripts/serve-dist.mjs` and drives headless Chromium. `smoke.spec.mjs` clicks Next through all 11 Plan 001 steps (title and SVG drawing on each, Back, "Start over", no console errors) and checks every page has no sideways scroll at 375px. `a11y.spec.mjs` runs axe (WCAG 2.x A/AA plus best-practice rules) on every page in both light and dark color schemes and checks the stepper works from the keyboard. `dispatch-preview.spec.mjs` covers the fictional dispatch to intake walkthrough, keyboard activation, handoff visibility, restart and refresh. `dispatch-preview.spec.mjs` also covers repeat delays, custody, keyboard focus, retry and confirmed handoff at 375px. `shelter-resources.spec.mjs` checks the fundraising starter and the Plan 001 print action and print layout. `cat-tower.spec.mjs` walks every Plan 003 fit check, the keyboard path, and the print layout, and checks that the page states no size or weight. Requests to other hosts (Google Fonts) are stubbed so the tests don't need the network. CI also runs lychee against external links.
- **End-to-end tests**: Playwright (`tests/browser/`, config in `playwright.config.mjs`) serves `dist/` with `scripts/serve-dist.mjs` and drives headless Chromium. `smoke.spec.mjs` clicks Next through all 11 Plan 001 steps (title and SVG drawing on each, Back, "Start over", no console errors) and checks every page has no sideways scroll at 375px. `a11y.spec.mjs` runs axe (WCAG 2.x A/AA plus best-practice rules) on every page in both light and dark color schemes and checks the stepper works from the keyboard. `dispatch-preview.spec.mjs` covers the fictional dispatch to intake walkthrough, keyboard activation, handoff visibility, restart and refresh. `dispatch-preview.spec.mjs` also covers repeat delays, custody, keyboard focus, retry and confirmed handoff at 375px. `shelter-resources.spec.mjs` checks the fundraising starter and the Plan 001 print action and print layout. `play-yard.spec.mjs` walks every Plan 004 run check, the keyboard path, and the print layout, and checks that the page states no size or weight. Requests to other hosts (Google Fonts) are stubbed so the tests don't need the network. CI also runs lychee against external links.
- **End-to-end tests**: Playwright (`tests/browser/`, config in `playwright.config.mjs`) serves `dist/` with `scripts/serve-dist.mjs` and drives headless Chromium. `smoke.spec.mjs` clicks Next through all 11 Plan 001 steps (title and SVG drawing on each, Back, "Start over", no console errors) and checks every page has no sideways scroll at 375px. `a11y.spec.mjs` runs axe (WCAG 2.x A/AA plus best-practice rules) on every page in both light and dark color schemes and checks the stepper works from the keyboard. `dispatch-preview.spec.mjs` covers the fictional dispatch to intake walkthrough, keyboard activation, handoff visibility, restart and refresh. `dispatch-preview.spec.mjs` also covers repeat delays, custody, keyboard focus, retry and confirmed handoff at 375px. `shelter-resources.spec.mjs` checks the fundraising starter and the Plan 001 print action and print layout. `feeding-stand.spec.mjs` walks the Plan 005 station sheet, checks that it states no cut list, stand height, or weight rating, and checks the print layout. Requests to other hosts (Google Fonts) are stubbed so the tests don't need the network. CI also runs lychee against external links.
- **End-to-end tests**: Playwright (`tests/browser/`, config in `playwright.config.mjs`) serves `dist/` with `scripts/serve-dist.mjs` and drives headless Chromium. `smoke.spec.mjs` clicks Next through all 11 Plan 001 steps (title and SVG drawing on each, Back, "Start over", no console errors) and checks every page has no sideways scroll at 375px. `a11y.spec.mjs` runs axe (WCAG 2.x A/AA plus best-practice rules) on every page in both light and dark color schemes and checks the stepper works from the keyboard. `dispatch-preview.spec.mjs` covers the fictional dispatch to intake walkthrough, keyboard activation, handoff visibility, restart and refresh. `dispatch-preview.spec.mjs` also covers repeat delays, custody, keyboard focus, retry and confirmed handoff at 375px. `shelter-resources.spec.mjs` checks the fundraising starter and the Plan 001 print action and print layout. `donor-update.spec.mjs` walks the six donor-update checks, confirms there is no sample dollar amount and no browser storage, and checks the print layout. Requests to other hosts (Google Fonts) are stubbed so the tests don't need the network. CI also runs lychee against external links.
- **End-to-end tests**: Playwright (`tests/browser/`, config in `playwright.config.mjs`) serves `dist/` with `scripts/serve-dist.mjs` and drives headless Chromium. `smoke.spec.mjs` clicks Next through all 11 Plan 001 steps (title and SVG drawing on each, Back, "Start over", no console errors) and checks every page has no sideways scroll at 375px. `a11y.spec.mjs` runs axe (WCAG 2.x A/AA plus best-practice rules) on every page in both light and dark color schemes and checks the stepper works from the keyboard. `dispatch-preview.spec.mjs` covers the fictional dispatch to intake walkthrough, keyboard activation, handoff visibility, restart and refresh. `dispatch-preview.spec.mjs` also covers repeat delays, custody, keyboard focus, retry and confirmed handoff at 375px. `shelter-resources.spec.mjs` checks the fundraising starter and the Plan 001 print action and print layout. `paperwork.spec.mjs` walks every adoption paperwork check, including keyboard activation, print layout, and a refresh that starts over. Requests to other hosts (Google Fonts) are stubbed so the tests don't need the network. CI also runs lychee against external links.

## How to Run Tests

- Full suite: `bash scripts/test-site.sh`
- With coverage: n/a (static HTML; no line coverage is measured)
- A single test or subset: `npx html-validate "dist/**/*.html"`, `python scripts/check_links.py dist`, `bash scripts/test_check_links.sh`, or (after `bash scripts/build-site.sh`) `npx playwright test` / `npx playwright test a11y`
- One-time setup for the browser tests: `npm ci` then `npx playwright install chromium`

## Coverage Targets

Targets are a floor, not a ceiling. Changes that drop measured coverage below a floor require explicit, documented justification.

| Scope | Metric | Floor |
| --- | --- | --- |
| Every built page | Passes html-validate | 100% |
| Internal links and anchors | Resolve | 100% |
| `scripts/check_links.py` failure modes | Negative test per break type | 100% |
| Plan guide steps | Each step clicked through in a browser, title and drawing render | 100% |
| Every built page | No axe violations (WCAG 2.x A/AA + best-practice) | 100% |
| Every built page | No horizontal scroll at 375px, no console errors | 100% |

New or modified code should meet the floor on its own, not lean on untouched legacy code.

## Continuous Coverage Evaluation

Coverage is measured on every change (locally and, where possible, in CI). Record the latest figures here so trends stay visible.

| Date | Overall coverage | Notes |
| --- | --- | --- |
| 2026-10-16 | 4 of 4 pages valid, 0 broken links | Baseline: home, plans index, Plan 001, 404 |
| 2026-10-22 | 4 of 4 pages valid, 0 broken links; 11 of 11 guide steps pass; 4 of 4 pages pass axe and 375px | Added Playwright + axe (10 browser tests). Axe found one issue (Plan 001 had no `<main>` landmark), fixed. |
| 2026-10-26 | 5 of 5 pages valid, 0 broken links; 5 of 5 pages pass axe in light and dark, and 375px | "Pegboard & Paws" redesign. Axe now also runs in dark mode (17 browser tests). |
| 2026-10-30 | 6 of 6 pages valid, 0 broken links; 6 of 6 pages pass axe in light and dark, and 375px | Added `demo.html` to the page list (20 browser tests). Strict CSP: smoke check fails on any inline script or style. |
| 2026-11-09 | 7 of 7 pages valid, 0 broken links, 24 browser tests passed | Dispatch to intake preview added to the workflow, light and dark axe, and 375px layout checks. |
| 2026-11-09 | 7 of 7 pages valid, 0 broken links, 26 browser tests passed | Intake delay and retry at 375px, fundraising starter navigation, and print rendering in Chromium. |
| 2026-11-09 | 7 of 7 pages valid, 0 broken links, 29 browser tests passed | Separate receipt, local fundraising math and volunteer shopping checks. |
| 2026-11-17 | 8 of 8 pages valid, 0 broken links, 30 browser tests passed | First-weeks adopter checklist, including keyboard, restart, refresh and 375px. Axe covers the new page in light and dark. |
| 2026-11-20 | 8 of 8 pages valid, 0 broken links, 31 browser tests passed | Plan 002 measuring sheet: stepper, keyboard, blank print log, no pipe lengths. Axe and 375px include the new page. |
| 2026-11-24 | 8 of 8 pages valid, 0 broken links, 31 browser tests passed | Plan 003 fit sheet: six checks, keyboard, print layout, no stored notes. |
| 2026-12-01 | 8 of 8 pages valid, 0 broken links, 31 browser tests passed | Plan 004 run sheet: six checks, keyboard, print layout, no stored notes. |
| 2026-12-08 | 8 of 8 pages valid, 0 broken links, 31 browser tests passed | Plan 005 station sheet: walkthrough, keyboard, print layout, light and dark axe, and 375px. |
| 2026-12-09 | 8 of 8 pages valid, 0 broken links, 30 browser tests passed | Donor update sheet: six checks, no sample amounts, print layout, light and dark axe, and 375px. |
| 2026-12-11 | 8 of 8 pages valid, 0 broken links, 30 browser tests passed | Adoption paperwork sheet added to the page list, light and dark axe, 375px, and its own browser spec. |

A downward trend is a signal to investigate, even when the number stays above the floor.

## Coverage Gap Log

Track known untested behavior here. A percentage alone hides gaps; this log makes them explicit. Each entry should have a follow-up item in `TODO.md` under Testing.

| Gap ID | Area / behavior | Risk | Related requirement | Status | TODO ref |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | Visual layout and the Plan 001 stepper JS are only checked by hand in a browser | med | FR-006, NFR-006 | Closed 2026-10-22 (`tests/browser/smoke.spec.mjs`) | TODO.md Testing |
| GAP-002 | Accessibility (contrast, keyboard) is not checked automatically | med | NFR-005 | Closed 2026-10-22 (`tests/browser/a11y.spec.mjs`) | TODO.md Testing |
| GAP-003 | Browser tests run in Chromium only, and pixel-level looks (spacing, fonts) still need a human eye. Axe can't judge everything (for example whether alt text is meaningful). | low | NFR-005, NFR-006 | Open | TODO.md Testing |

## Requirement Coverage

For product-facing repositories, every requirement ID should map to at least one test. The authoritative mapping lives in `docs/REQUIREMENTS_TRACEABILITY.md`. Requirements with no verifying test are gaps and should appear in the gap log above.
