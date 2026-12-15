# Session: Plan 001 size check on current main

- **Date:** 2026-12-15
- **Agent:** Cursor Grok 4.7
- **Branch / PR:** cursor/project-feature-completeness-evaluation-fd08
- **Topics:** Plan 001, size check, small cot, large cot, FR-020, site/plans/001-shelter-cot/size, cut list, plate key
- **Related:** docs/sessions/2026-12-10 work on branch cursor/project-feature-evaluation-2f05 (never opened as a pull request), docs/sessions/2026-12-13-combine-open-pull-requests.md, FR-020

## Request

List the current project features, judge how complete each one is, and fill the weakest. If they were equally broad, pick by how much the product needs that output. Follow the engineering constitution. Open a pull request for a person to approve.

## Context

Main already has the home page, Plan 001's draft guide, plans 002 through 005 as prep sheets, the shelters page with a fundraising estimator, the donor update, the dispatch preview, the first-weeks checklist, and the paperwork, training, and insurance sheets. Those are similar in breadth: a short walkthrough, a print layout, and no browser storage. The plate key still described version 0.1.0 and called the adopter pages research only. Plan 001's sizing note was still one sentence, and it said small and large versions would be easy to add later. A size-check sheet for that gap already existed on `cursor/project-feature-evaluation-2f05`. The 2026-12-13 combine left that branch out and asked a person whether it should get a pull request.

## Decisions

- The agent chose the Plan 001 size gap. Furniture is the plan a volunteer can build today, so cutting the wrong length is the failure that matters most. Every other named plan and adopter phrase already has a page.
- Port the existing sheet and its browser test. Do not cherry-pick the old commit. That commit rewrote shared files that the combine has since replaced.
- Rejected a new adopter page, a new plan name, a cut list, a weight rating, and a second copy of any existing sheet.
- The sheet still tells the reader to copy the draft footprint off the guide. It does not repeat those figures.
- FR-020 is the requirement. The combine had left that number unused for this sheet.
- The plate keeps its figure. Numeral 10 now names the sheets and adopter pages, and numeral 12 includes the size check. The caption no longer says 0.1.0. A separate drawing of every page would crowd a plate whose cot is still dashed.

## Discoveries

- `scripts/build-site.sh` copies `site/` and then overwrites `dist/plans/001-shelter-cot/index.html` with `guide.html`. A `size/` folder under `site/plans/001-shelter-cot/` survives that copy.
- The Plan 001 guide stores its current step in `localStorage`. A test that opens the guide and then the size check still sees that key. The size check adds none.
- Open pull requests: none. The size-check branch was the only unmerged product work.

## Outcome

Added `/plans/001-shelter-cot/size/`, linked from the guide, the plans index, the home page, and the demo. Six checks, a print layout, no browser storage, and no pipe length, fabric size, or weight rating. The plate key and caption match version 0.2.0. `bash scripts/test-site.sh` passed: 17 pages valid, 0 broken links, 73 browser tests. No release was cut. `VERSION` stays 0.2.0 because the other unreleased sheets have not been tagged yet.

## Open Questions

A person still has to measure a real spot and build the medium cot before any small or large cut list exists. The sheet is only the paper for that measurement.
