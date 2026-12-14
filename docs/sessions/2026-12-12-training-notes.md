# Session: Training notes

- **Date:** 2026-12-12
- **Agent:** Grok 4.7 (Cursor Automation)
- **Branch / PR:** `cursor/bc-2e2105fb-615c-4373-9cd6-291aa41f7db5-fa65`, pull request 43
- **Topics:** training notes, adopters, FR-022, site/adopters/training, training program, session length
- **Related:** docs/product/app-vision.md, FR-022, pull requests 23, 29, 32, 33, 34, 37, 38, 42, branch cursor/project-feature-evaluation-2f05

## Request

List the current project features, judge how complete each one is, and fill in the weakest. If several are equally thin, pick the one that matters most for this product. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, the site has a home page, Plan 001's draft guide, a shelters page with a fundraising starter, a dispatch to intake preview, a printable shopping list, and a demo. Plans 002 through 005, the donor update, the first-weeks checklist, the receipt tools, and the adoption paperwork sheet already exist on other branches. The adopter app on main is still one sentence. The first-weeks pull request covers food, grooming, prevention, vaccine papers, and a town-license question, and it says the project does not sell insurance. Training was still only a word in the care-guides list. Pull requests 23 and 29 both use FR-012. The size-check branch is one commit ahead of main and has no pull request.

## Decisions

- The agent chose training notes. Paperwork, the adoption handoff, already has pull request 42. Training is the care note a family needs after the animal is home, and no open pull request covers it. Insurance stays a referral. Selling it needs a license, and pull request 29 already says the project does not sell it.
- The sheet is blank lines a family or counselor fills from what the shelter or foster already said. It is not a training program. It names no method and no tool, sets no session length, and does not require a class. It stores nothing.
- The page lives at `/adopters/training/` so it does not replace `/adopters/` from the first-weeks pull request or `/adopters/paperwork/` from pull request 42.
- FR-022 is the requirement id. FR-012 through FR-021 stay unused on this branch.
- The size check, the plan prep sheets, the donor update, the first-weeks checklist, and the paperwork sheet were not rebuilt.

## Discoveries

- `cursor/project-feature-evaluation-2f05` still contains the Plan 001 size check (FR-020) and still has no pull request.
- Pull request 23 and pull request 29 both define FR-012. Later branches skipped to FR-015 and up. Pull request 42 uses FR-021. A merge of those branches will need one owner for each id.

## Outcome

Added the printable sheet, a browser test, and links from the home page, the software preview, the shelters page, and the demo. `bash scripts/test-site.sh` passed: 8 pages valid, no broken links, 30 browser tests. The secrets sweep and the traceability check passed. No method, session length, class requirement, dose, or pipe length was added. The size-check branch was left as it is.

## Open Questions

- A counselor or foster still has to try the sheet against what they already tell families and say which lines are useless.
- The size-check commit still needs its own pull request. This session did not open one, because that work is already written and must not be copied.
- Which of pull requests 23 and 29 keeps FR-012 is a merge decision, not part of this sheet.
- Pet insurance is still only a caution. It stays out until someone who can lawfully refer a family writes the note.
