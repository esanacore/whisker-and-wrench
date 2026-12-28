# Session: Build-day sheet

- **Date:** 2026-12-28
- **Agent:** Grok 4.7 (Cursor Automation)
- **Branch / PR:** `cursor/project-feature-completeness-analysis-a668`, pull request 61
- **Topics:** build-day sheet, Plan 001, FR-033, site/plans/001-shelter-cot/build-day, volunteer crew, cut list
- **Related:** ROADMAP Plan 001, FR-006, FR-011, FR-014, pull requests 47, 48, 50, 52, 53, 54, 55, 59, 60, docs/sessions/2026-12-25-grooming-notes.md

## Request

List the current project features, judge how complete each one is, and fill in the weakest. If several are equally thin, pick the one that matters most for this product. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, the named pages are similar in breadth: Plan 001's draft guide, prep sheets for Plans 002 to 005, the shelters page with a fundraising starter and donor update, the dispatch preview, the first-weeks checklist, and printable paperwork, training, insurance, and grooming sheets. Open pull requests already cover the medium cot size check (47), the plate redraw (48), shelf-price lines (50), the cut list (52), vaccine papers notes (53), registration notes (54), food notes (55), prevention notes (59), and dispatch review notes (60). The 2026-12-26 note said not to add another blank adopter page. The 2026-12-27 note then added dispatch review notes. Furniture plans are the live published product. The shelters page already offers help running a build day, and Plan 001 had no sheet for that crew.

## Decisions

- The agent chose a volunteer build-day sheet. Remaining first-weeks sheets, Plan 001 size/cut/price work, the plate, and dispatch review already have open pull requests. Contact email and a real test build still need a person. A build-day sheet supplements the only published furniture guide without inventing lengths.
- The sheet is blank lines a volunteer crew fills during a medium Plan 001 build. It is not a cut list. It sets no store price and no weight rating. It stores nothing.
- The page lives at `/plans/001-shelter-cot/build-day/` under `site/`, because the build copies `guide.html` over the plan index.
- FR-033 is the requirement id. FR-020 and FR-025 through FR-032 stay with the open pull requests that already use them.
- The open pull requests were not rebuilt. No small or large cut list, store price, or weight rating was added.
- A phone check found Start over wrapping and the six dots crowding one 375px row. The nav now keeps the two buttons on the first row and the dots on the next.

## Discoveries

- `scripts/build-site.sh` overwrites `dist/plans/001-shelter-cot/index.html` with `guide.html`. A sheet for Plan 001 has to live under `site/`.
- The plans index lede already said a published guide has a cut sheet. Dropping that phrase would have been a regression, so it stayed.
- Six step dots plus Back and Start over do not fit on one 375px row. The same wrap showed up on the dispatch review sheet.

## Outcome

Added the printable sheet, a browser test, and links from the home page, the plans index, the Plan 001 guide, the shelters page, and the demo. `bash scripts/test-site.sh` passed: 18 pages valid, no broken links, 77 browser tests. A browser walkthrough covered the home-page link, the six checks, keyboard use, print, the related page links, and the 375px heading. After the nav fix, Start over stayed on one line at 375px. No cut length, store price, or weight rating was added.

## Open Questions

- A volunteer crew still has to try the sheet on a real Plan 001 build and say which lines stay empty. A cut list, a store price, or a weight rating written onto this sheet would be a guess.
- Pull requests 47, 48, 50, 52, 53, 54, 55, 59, and 60 still need review. If 48 and this change both land, keep numerals 28, 30, and 32 on the plate and mention the build-day sheet with the other sheets left off the plate.
