# Session: Dispatch review notes

- **Date:** 2026-12-27
- **Agent:** Grok 4.7 (Cursor Automation)
- **Branch / PR:** `cursor/project-feature-completeness-evaluation-93b4`, pull request 60
- **Topics:** dispatch review notes, software preview, FR-032, site/software/review, case record, facilitator guide
- **Related:** docs/product/dispatch-walkthrough.md, FR-008, FR-009, FR-012, pull requests 47, 48, 50, 52, 53, 54, 55, 58, 59

## Request

List the current project features, judge how complete each one is, and fill in the weakest. If several are equally thin, pick the one that matters most for this product. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, the site has a home page, Plan 001's draft guide, prep sheets for plans 002 to 005, a shelters page with a fundraising starter and donor update, a dispatch to intake preview, a first-weeks checklist, paperwork, training notes, insurance notes, and a demo. Open pull requests already cover the Plan 001 size check, the plate redraw, shelf-price lines, the printable cut list, and printable sheets for vaccine papers, town registration, food, grooming, and prevention. The 2026-12-26 note said every first-weeks question already had a sheet or an open pull request, and that another blank adopter page should not be added.

## Decisions

- The agent scored the named pages as similar in breadth. Contact email, Plan 001's test build, and DNS redirects still need a person. Among the remaining product gaps, the dispatch preview was the weakest feature that an agent could supplement: animal control is half the product, and the review of that walkthrough lived only in `docs/product/dispatch-walkthrough.md`.
- The sheet is blank lines an officer and an intake worker fill after the fictional walkthrough. It is not a case record and not a dispatch procedure. It sets no required field, no custody rule, and no receiving location. It stores nothing.
- The page lives at `/software/review/` so it sits next to the walkthrough it records.
- FR-032 is the requirement id. FR-020 and FR-025 through FR-031 stay with the open pull requests that already use them.
- The open pull requests were not rebuilt. No persistence, no real case field, and no store price or cut length was added.
- A phone check found the six dots and the Start over label crowding one 375px row. The nav now keeps the two buttons on the first row and the dots on the next.

## Discoveries

- Later open pull requests already claim FR-020 and FR-025 through FR-031, even though those pages are not on main.
- Pull request 48 still owns the plate redraw. This change leaves the review notes off the plate and names them in the key's left-off list.
- Print hides the drawings on this sheet, the same as the other printable sheets.

## Outcome

Added the printable sheet, a browser test, and links from the home page, the software preview, the shelters page, and the demo. `bash scripts/test-site.sh` passed: 17 pages valid, no broken links, 73 browser tests. The secrets sweep, the traceability check, the demo page check, and the drawings check passed. No required field, custody rule, receiving location, or stored call was added.

## Open Questions

- A field officer and an intake worker still have to try the sheet and say which lines are useless. A required field written before that review would be a guess.
- Persistence still waits on that review, and on which system owns the case reference.
- Pull requests 47, 48, 50, 52, 53, 54, 55, 58, and 59 still need a maintainer's review.
