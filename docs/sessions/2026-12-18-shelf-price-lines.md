# Session: Shelf price lines

- **Date:** 2026-12-18
- **Agent:** Grok 4.7 (Cursor Automation)
- **Branch / PR:** `cursor/project-feature-completeness-evaluation-b461`
- **Topics:** shelf price, Plan 001, shopping list, FR-025, plans/001-shelter-cot
- **Related:** FR-025, FR-011, FR-014, pull requests 47 and 48

## Request

List the current features, judge how complete each one is, and supplement the weakest. If they are equal in breadth, choose by how much the product needs that feature. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, the live pages are a home page, Plan 001's draft guide, four prep sheets (Plans 002 to 005), a shelters page with a fundraising estimator, a donor update sheet, a dispatch preview, a first-weeks checklist, and three adopter sheets (paperwork, training, insurance), plus a demo. Each of those is a short walkthrough with a print layout and tests. Pull request 47 is the medium cot size check. Pull request 48 redraws the plate. Dependabot pull request 49 bumps html-validate. None of those were rebuilt.

The pages are similar in breadth. The product a volunteer can take to a store today is Plan 001. Its shopping list could be checked and printed, and it still had nowhere to write the price on the shelf. The published $40–55 figure is an estimate that has not been checked at a store.

## Decisions

- Supplemented Plan 001's shopping list with a blank shelf-price line on each of the ten parts. The line is text and an underline, not a field, and nothing about it is stored.
- Left the $40–55 figure in place and labeled it an estimate on the home page as well as the guide. No store price was invented.
- Did not add a page. Plans 002 to 005, the adopter sheets, and the donor update are already as complete as they can be before a person fills them. The size check and the plate redraw already have pull requests.
- Did not assign FR-020. Pull request 47 uses it. This change is FR-025.
- Did not redraw `plate.svg`. Numeral 24's key now says each part has a blank shelf-price line. Pull request 48 redraws the figure, so a merge of both has to keep that sentence on numeral 24.

## Discoveries

- The shopping rows are built in `plans/001-shelter-cot/guide.js`. Ten rows are parts or tools. Four aisle headings are not rows.
- Print already hides the checkboxes and the progress controls, and it keeps the shopping section. The new line sits in that section, so it prints.
- The guide stores only the current build step (`cot-step`). The price line adds no key.

## Outcome

The shopping list now shows "Shelf price" and a blank line on every part, on screen and in print. `bash scripts/test-site.sh` passed: 16 pages valid, 0 broken links, 70 browser tests. The secrets sweep and the drawings check passed. No release was cut. `VERSION` stays 0.2.0.

## Open Questions

- What a real shelf charges is still unknown until someone writes it down at a store.
- Whether pull request 47 or 48 merges first will decide the plate-key wording for numeral 24. Keep the shelf-price sentence either way.
