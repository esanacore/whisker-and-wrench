# Session: Adoption paperwork sheet

- **Date:** 2026-12-11
- **Agent:** Grok 4.7 (Cursor Automation)
- **Branch / PR:** `feat/adoption-paperwork-sheet`, pull request 42
- **Topics:** adoption paperwork, adopters, FR-021, site/adopters/paperwork, contract, fee
- **Related:** docs/product/app-vision.md, FR-021, pull requests 23, 29, 32, 33, 34, 37, 38, branch cursor/project-feature-evaluation-2f05

## Request

List the current project features, judge how complete each one is, and fill in the weakest. If several are equally thin, pick the one that matters most for this product. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, the site has a home page, Plan 001's draft guide, a shelters page with a fundraising starter, a dispatch to intake preview, a printable shopping list, and a demo. Plans 002 through 005, the donor update, the cot size check, the first-weeks checklist, and the receipt tools already exist on other branches. The adopter app is still one sentence on main. The first-weeks pull request covers food, grooming, prevention, vaccine papers, and a town-license question. Training, insurance, and adoption paperwork were still only phrases in the app vision. Pull requests 23 and 29 both use FR-012. The size-check branch is one commit ahead of main and has no pull request.

## Decisions

- The agent chose adoption paperwork. It is the handoff that finishes an adoption, and no open pull request covers it. Training and insurance were equally thin. Training is care after the animal is home. Insurance is a referral, and selling it needs a license. The first-weeks pull request already says the project does not sell insurance.
- The sheet is blank lines a shelter fills from its own agreement. It is not a contract. It sets no fee, no deadline, and no list of papers a town requires. It stores nothing.
- The page lives at `/adopters/paperwork/` so it does not replace `/adopters/` from the first-weeks pull request.
- FR-021 is the requirement id. FR-012 through FR-020 stay unused on this branch.
- The size check, the plan prep sheets, the donor update, and the first-weeks checklist were not rebuilt.

## Discoveries

- `cursor/project-feature-evaluation-2f05` contains the Plan 001 size check (FR-020) and is based on current main, but no pull request is open for it.
- Pull request 23 and pull request 29 both define FR-012. Later branches skipped to FR-015 and up. A merge of both will need one of those ids changed.

## Outcome

Added the printable sheet, a browser test, and links from the home page, the software preview, the shelters page, and the demo. `bash scripts/test-site.sh` passed: 8 pages valid, no broken links, 30 browser tests. The secrets sweep and the traceability check passed. No fee, dose, or legal paper list was added. The size-check branch was left as it is.

## Open Questions

- A counselor still has to try the sheet against a real agreement and say which lines are useless.
- The size-check commit still needs its own pull request. This session did not open one, because that work is already written and must not be copied.
- Which of pull requests 23 and 29 keeps FR-012 is a merge decision, not part of this sheet.
