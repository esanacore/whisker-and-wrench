# Session: Prevention notes

- **Date:** 2026-12-26
- **Agent:** Grok 4.7 (Cursor Automation)
- **Branch / PR:** `cursor/project-feature-completeness-evaluation-b02c`, pull request 59
- **Topics:** prevention notes, adopters, FR-031, site/adopters/prevention, flea, tick, heartworm, veterinary advice
- **Related:** docs/product/app-vision.md, FR-024, FR-031, pull requests 47, 48, 50, 52, 53, 54, 55, 58

## Request

List the current project features, judge how complete each one is, and fill in the weakest. If several are equally thin, pick the one that matters most for this product. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, the named pages are similar in breadth: Plan 001's draft guide, four prep sheets, the shelters page, the fundraising starter, the donor update, the dispatch preview, the first-weeks checklist, and the paperwork, training, and insurance sheets. Open pull requests already cover the size check, the plate redraw, shelf-price lines, the cut list, vaccine papers, registration notes, food notes, and grooming notes. Prevention was still only a first-weeks question. The adopter app is the gap the software research calls out, and pest prevention is one of its named care topics.

## Decisions

- The agent chose prevention notes. Food, grooming, vaccine papers, and town registration already have sheets on open pull requests. Prevention was the remaining first-weeks question with no page.
- The sheet is blank lines a family fills from what the shelter or veterinarian already said. It is not veterinary advice. It names no product, sets no dose, and sets no schedule. It does not tell anyone to treat. It stores nothing.
- The page lives at `/adopters/prevention/` so it does not replace `/adopters/` or the other printable sheets.
- FR-031 is the requirement id. FR-020 and FR-025 through FR-030 stay with the open pull requests that already use them.
- The open pull requests were not rebuilt. No product name, dose, schedule, or treatment instruction was added.

## Discoveries

- `docs/PRODUCT_REQUIREMENTS.md` still said FR-012 through FR-018 were reserved by open pull requests. Those ids are defined on main after the combine. The leftover sentence was corrected in this change.
- Pull requests 47, 48, 50, 52, 53, 54, 55 and 58 edit the same shared files. A later merge has to keep each feature's sentence.

## Outcome

Added the printable sheet, a browser test, and links from the home page, the first-weeks checklist, the software preview, the shelters page, and the demo. `bash scripts/test-site.sh` passed: 17 pages valid, no broken links, 73 browser tests. A browser walkthrough covered the home link, all six notes, keyboard arrows, reload, print layout, the related pages, and 375px and 320px widths. The secrets sweep, drawings check, and declared tests passed. No product, dose, schedule, or treatment instruction was added.

## Open Questions

- A shelter counselor, foster, or veterinarian still has to try the sheet and say which lines are useless. A product name, a dose, or a schedule written before that review would be a guess.
- After this sheet, every first-weeks question on main has a printable sheet or an open pull request. Do not add another blank adopter page.
- Remaining gaps that still need a person: build-test Plan 001, officer review of dispatch before any persistence, a shelter trial of the fundraising starter, reviews of the printable sheets, and Cloudflare Email Routing (DNS, needs Eric's approval).
