# Session: Plan 001 size check

- **Date:** 2026-12-10
- **Agent:** Cursor Grok 4.7
- **Branch / PR:** cursor/project-feature-evaluation-2f05
- **Topics:** Plan 001, size check, small cot, large cot, FR-020, plans/001-shelter-cot, cut list
- **Related:** FR-020. Open pull requests left untouched: #23, #29, #32, #33, #34, #37, #38.

## Request

List the current project features, judge how complete each one is, and fill the weakest. If they were equally thin, pick by how much the product needs that output. Follow the engineering constitution. Open a pull request for a person to approve.

## Context

The session log on main was empty. Later feature work sits on open pull requests, recorded in automation memory: a fundraising estimator and receipt (#23), an adopter checklist (#29), prep sheets for plans 002 through 005 (#32, #33, #34, #37), and a donor update (#38). Those were not rebuilt. Plan 001 is still a calculated draft. Dispatch still needs an officer before any saved case. Email routing still needs Eric, because it changes DNS.

## Decisions

- The agent chose the Plan 001 size gap. The guide's sizing note was one sentence, and it said small and large versions would be easy to add later. That is the only named furniture promise with no page and no open pull request. Furniture is the plan a volunteer can build today, so a wrong-size cut is the failure that matters most.
- Rejected another named plan, a cut list, a weight rating, and a second copy of the adopter, fundraising, or plan 002 through 005 sheets.
- The sheet tells the reader to copy the draft footprint off the existing guide. It does not repeat those figures, so a later measured build has one place to correct them.
- FR-020 is the new requirement. FR-012 through FR-019 stay unused here because other open pull requests already use them.

## Discoveries

- `scripts/build-site.sh` copies `site/` and then overwrites `dist/plans/001-shelter-cot/index.html` with `guide.html`. A `size/` folder under `site/plans/001-shelter-cot/` survives that copy. The other plan sheets use `measure.html` and a build-script change that is not on main yet. Putting this sheet in `site/` avoids that conflict.
- The Plan 001 guide stores its current step in `localStorage`. A test that opens the guide and then the size check still sees that key. The size check adds none.

## Outcome

Added `/plans/001-shelter-cot/size/`, linked from the guide, the plans index, the home page, and the demo. Six checks, a print layout, no browser storage, and no pipe length, fabric size, or weight rating. `bash scripts/test-site.sh` passed: 8 pages valid, 0 broken internal links, 30 browser tests. Secrets sweep is recorded with the commit. No release was cut.

## Open Questions

A person still has to measure a real spot and build the medium cot before any small or large cut list exists. The sheet is only the paper for that measurement.
