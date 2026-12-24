# Session: Food notes

- **Date:** 2026-12-24
- **Agent:** Grok 4.7 (Cursor Automation)
- **Branch / PR:** `cursor/project-feature-completeness-evaluation-87a0`, pull request 55
- **Topics:** food notes, diet, adopters, FR-029, site/adopters/food, feeding plan, veterinary advice
- **Related:** docs/product/app-vision.md, FR-024, FR-029, pull requests 47, 48, 50, 52, 53, 54

## Request

List the current project features, judge how complete each one is, and fill in the weakest. If several are equally thin, pick the one that matters most for this product. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, the named pages are similar in breadth: Plan 001's draft guide, prep sheets for Plans 002 to 005, the shelters page with a fundraising starter and donor update, the dispatch preview, the first-weeks checklist, and printable paperwork, training, and insurance sheets. Open pull requests already cover the medium cot size check (47), the plate redraw (48), shelf-price lines (50), the cut list (52), vaccine papers notes (53), and registration notes (54). Food, grooming, and prevention were still only first-weeks questions. The adopter app vision names diet, grooming, and pest prevention. Diet is the first of those care topics.

## Decisions

- The agent chose food notes. Vaccine papers and town registration already have open pull requests. Food, grooming, and prevention were equally thin. Food comes first on the first-weeks checklist, and a family has to get that question right before grooming or prevention.
- The sheet is blank lines a family fills from what the shelter already said. It is not a feeding plan and not veterinary advice. It names no food, sets no amount, and sets no schedule. It does not tell anyone to change food. It stores nothing.
- The page lives at `/adopters/food/` so it does not replace `/adopters/` or the other printable sheets.
- FR-029 is the requirement id. FR-020 and FR-025 through FR-028 stay with the open pull requests that already use them.
- The first note is titled "Who mentioned it" so it does not collide with "Who to ask first."
- Pull requests 47, 48, 50, 52, 53, and 54 were not rebuilt. No food name, amount, schedule, or cut list was invented.
- Grooming notes and prevention notes stay for a later session. They are the next equally thin first-weeks questions.

## Discoveries

- Yesterday's registration notes session said every first-weeks question already had a printable sheet or an open pull request. That was not true of food, grooming, or prevention. Those three were still only questions on `/adopters/`.
- The first-weeks food card still tells a family to ask how much Pebble has been eating. That sentence asks the shelter. The new sheet itself sets no amount.
- "FOOD NOTES" fits a 375px phone at the shared heading size.

## Outcome

Added the printable sheet, a browser test, and links from the home page, the first-weeks checklist, the software preview, the shelters page, and the demo. `bash scripts/test-site.sh` passed: 17 pages valid, no broken links, 73 browser tests. A browser walkthrough covered the home-page link, the six notes, keyboard use, print, the related page links, and the 375px heading. No food name, amount, or schedule was added.

## Open Questions

- A shelter counselor or veterinarian still has to try the sheet and say which lines stay empty. A food name or an amount written before that review would be a guess.
- Grooming and prevention are the remaining first-weeks questions with no printable sheet.
- Pull requests 47, 48, 50, 52, 53, and 54 still need review. If 48 and this change both land, keep numerals 28, 30, and 32 on the plate and mention the food notes with the other adopter sheets.
