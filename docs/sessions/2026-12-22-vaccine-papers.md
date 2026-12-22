# Session: Vaccine papers notes

- **Date:** 2026-12-22
- **Agent:** Grok 4.7 (Cursor Automation)
- **Branch / PR:** `cursor/project-feature-completeness-evaluation-cef0`
- **Topics:** vaccine papers, adopters, FR-027, site/adopters/vaccines, medical record, microchip
- **Related:** docs/product/app-vision.md, FR-024, FR-027, pull requests 47, 48, 50, 52

## Request

List the current project features, judge how complete each one is, and fill in the weakest. If several are equally thin, pick the one that matters most for this product. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, every named furniture plan has either Plan 001's draft guide or a prep sheet. Paperwork, training, and insurance already have printable sheets. Vaccine records are named on the home page and in the adopter app vision, and they were still only a question on the first-weeks checklist. Town registration is the other first-weeks question with no sheet. Open pull requests 47, 48, 50 and 52 already cover the Plan 001 size check, the plate redraw, shelf-price lines, and the printable cut list.

## Decisions

- The named walkthrough pages are similar in breadth. Vaccine papers were thinner: a question card, with nowhere to copy the papers a shelter already handed over.
- Vaccine papers were chosen over town registration because missing papers delay the first vet visit, and the adopter app is the gap the software research calls out.
- The sheet is blank lines a family fills from papers the shelter already handed over. It is not a medical record and not veterinary advice. It names no vaccine, sets no dose, and sets no due date. It does not tell anyone to vaccinate. It stores nothing. A chip number stays off the sheet.
- The page lives at `/adopters/vaccines/` so it does not replace `/adopters/`.
- FR-027 is the requirement id. FR-020, FR-025, and FR-026 stay with the open pull requests that already use them.
- Pull requests 47, 48, 50 and 52 were not rebuilt. Plan 001 guide files were left alone.

## Discoveries

- The plate on main still does not draw the adopter sheets. Pull request 48 redraws those pages. This change notes the new sheet in the key and leaves the figure alone.
- Town registration is the remaining first-weeks question with no printable sheet.

## Outcome

Added the printable sheet, a browser test, and links from the home page, the first-weeks checklist, the software preview, the shelters page, and the demo. `bash scripts/test-site.sh` passed: 17 pages valid, no broken links, 73 browser tests. A local browser pass walked the sheet, the inbound links, and a 375px layout. The secrets sweep and the drawings check passed. No vaccine name, dose, due date, chip number, or reminder was added.

## Open Questions

- A shelter counselor or veterinarian still has to try the sheet against papers they already hand over and say which lines are useless. A vaccine name, a dose, a due date, or a reminder written before that review would be a guess.
- Town registration is still only a first-weeks question.
