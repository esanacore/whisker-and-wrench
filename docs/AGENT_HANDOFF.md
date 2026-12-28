# Agent Handoff

This document helps transition work between different AI agent sessions or different agents.

**Before starting your session**, check `docs/SESSION_PLAN.md` for the previous agent's planned work and resumption notes, and `docs/MEMORY.md` to load durable codebase learnings and user preferences. The session plan captures *intent before work*; this handoff captures *state after work*.

## How to Handoff

When you are finishing a task or session, record the state here or in a dedicated `HANDOFF.md` file:

1. **Current Status**: What was achieved?
2. **Next Steps**: The Next Steps procedure from the end of your last push (see the constitution's `AI_WORKFLOW.md`, "Next Steps Procedure"): a numbered checklist in the order things should happen, every step tagged `HUMAN`, `AGENT`, or `AUTOMATED`, and every step only a person can do — hardware, credentials, UI-only settings, approvals — called out up front and described well enough to follow cold.
3. **Known Blockers**: What issues were encountered?
4. **Context Hints**: Are there specific files or discussions the next agent should read?

Replace the entry below at the end of every push; only the latest handoff is
kept. `constitution/scripts/check_next_steps.sh` checks the procedure's
format.

## Latest Handoff

- **Session**: 2026-12-28, build-day sheet.
- **Changes**: Branch `cursor/project-feature-completeness-analysis-a668`, pull request 61, adds a printable build-day sheet at `/plans/001-shelter-cot/build-day/` as FR-033. A volunteer crew prints the sheet and writes who is coming, the shopping trip, the dry-fit, and the cure check. The page is not a cut list. It sets no store price and no weight rating. It stores nothing.
- **Requirement ids**: FR-033 is new. FR-020 stays with pull request 47. FR-025 through FR-032 stay with pull requests 50, 52, 53, 54, 55, 59, and 60.
- **Verification**: `bash scripts/test-site.sh` passes: 18 pages checked, 77 browser tests, every smoke check. A browser walkthrough covered the home-page link, the six checks, keyboard use, print, the related page links, and the 375px heading. After the nav fix, Start over stayed on one line at 375px. The constitution checks that CI runs pass locally.
- **Release**: `VERSION` stays 0.2.0. The sheet is listed under Unreleased. No tag or release was made. Cutting a release is the maintainer's decision, and several earlier Unreleased features are still waiting on review of open pull requests.
- **Open follow-ups**: Pull requests 47, 48, 50, 52, 53, 54, 55, 59, and 60 are still open. A volunteer crew still has to try the build-day sheet on a real Plan 001 build. The shelter reviews for each sheet are in `TODO.md`.

## Next Steps

**Human action required:** steps 1, 3, and 4.

1. [ ] **HUMAN** — Review and merge the pull request for `cursor/project-feature-completeness-analysis-a668`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/plans/001-shelter-cot/build-day/ shows the build-day sheet and still says the page is not a cut list.
3. [ ] **HUMAN** — If pull request 48 is still open when this one merges, keep numerals 28, 30, and 32 on the plate and mention the build-day sheet with the other sheets left off the plate.
   - **Why a human:** choosing which drawing text survives a conflict is the maintainer's decision.
   - **You need:** this pull request and pull request 48.
   - **Procedure:**
     1. Open both diffs of `docs/drawings/README.md`.
     2. Keep numerals 28, 30, and 32 and the version 0.2.0 caption from pull request 48.
     3. Keep the sentence that `/plans/001-shelter-cot/build-day/` is left off the plate with the other printable sheets.
   - **Done when:** the key mentions the build-day sheet, and the plate caption does not say 0.1.0 if pull request 48 has merged.
4. [ ] **HUMAN** — Ask a volunteer crew to fill `/plans/001-shelter-cot/build-day/` during a real Plan 001 build.
   - **Why a human:** the page cannot run a build or see a real store receipt.
   - **You need:** the published sheet, a printer, the Plan 001 guide, and one volunteer crew.
   - **Procedure:**
     1. Print `/plans/001-shelter-cot/build-day/`.
     2. Fill it during the build from what the crew actually does. Leave a line empty when they do not have it.
     3. Do not write a home address, a phone number, or an email on a copy that might be posted.
     4. Note which lines stayed empty. Do not post names, addresses, or a store receipt on a public issue.
   - **Done when:** the filled sheet exists, and `TODO.md` says which lines stayed empty.
5. [ ] **AGENT** — Change the sheet only from that review. Do not add a cut list, a store price, or a weight rating before it. _(blocked by step 4)_
   - **Done when:** each change cites the review it came from.
6. [ ] **AGENT** _(suggestion)_ — After this pull request is reviewed, do not add another blank Plan 001 sheet unless a volunteer review asks for one.
   - **Done when:** the next session either records why it chose a different gap, or cites that review.
