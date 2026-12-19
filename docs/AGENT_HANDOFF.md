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

- **Session**: 2026-12-19, Plan 001 printable cut list.
- **Changes**: The Plan 001 guide now shows the calculated medium cut list at `#cut-list`. Printing the shopping list keeps that cut list and still hides the build stepper. The lengths are the ones already in the guide. No small or large length, store price, or weight rating was added.
- **Requirement ids**: FR-026. FR-020 stays with pull request 47. FR-025 stays with pull request 50.
- **Verification**: `bash scripts/test-site.sh` passes: 16 pages checked, 70 browser tests, every smoke check. Traceability covers 30 requirements. A browser pass checked the cut list, the shelters links, and the 375px layout.
- **Release**: `VERSION` stays 0.2.0. The cut list is listed under Unreleased. No tag or release was made.
- **Open follow-ups**: Pull requests 47, 48 and 50 are still open. A person still has to build and measure the medium cot before any calculated length changes.

## Next Steps

**Human action required:** steps 1, 3, 4 and 5.

1. [ ] **HUMAN** — Review and merge the pull request for `cursor/project-feature-completeness-evaluation-f73a`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/plans/001-shelter-cot/#cut-list shows the calculated medium lengths and still says the plan has not been build-tested.
3. [ ] **HUMAN** — If pull request 50 is still open when this one merges, keep both the blank shelf-price lines and the cut list.
   - **Why a human:** choosing which shopping-list and print-layout text survives a conflict is the maintainer's decision.
   - **You need:** this pull request and pull request 50.
   - **Procedure:**
     1. Open both diffs of `plans/001-shelter-cot/guide.html`, `guide.css` and `guide.js`.
     2. Keep each shopping row's blank shelf-price line from pull request 50.
     3. Keep the `#cut-list` section and the print rules that show it with the shopping list.
   - **Done when:** the printed shopping list still has a blank price line on each part and still includes the cut list.
4. [ ] **HUMAN** — If pull request 47 or 48 is still open when this one merges, keep the size-check page and the redrawn plate, and keep the cut-list sentence on numeral 24.
   - **Why a human:** choosing which drawing text survives a conflict is the maintainer's decision.
   - **You need:** this pull request and pull requests 47 and 48.
   - **Procedure:**
     1. Open the diffs of `docs/drawings/README.md`.
     2. Keep numerals 28, 30 and 32 and the version 0.2.0 caption if pull request 48 is in the merge.
     3. Keep the sentence on numeral 24 that the printable shopping list includes the calculated medium cut list.
   - **Done when:** the key mentions the cut list, and the plate caption does not say 0.1.0 if pull request 48 has merged.
5. [ ] **HUMAN** — Build one medium cot, measure the real fitting depths, and keep those notes with the printed cut list.
   - **Why a human:** the page cannot glue pipe or measure a fitting.
   - **You need:** the printed shopping list and cut list, the Plan 001 guide, and the parts for one medium cot.
   - **Procedure:**
     1. Print `/plans/001-shelter-cot/#shopping-list`.
     2. Hand the store the cut list. Dry-fit before gluing.
     3. Write any length that had to change. Do not post measurements, place names, or a dog's name on a public issue.
   - **Done when:** the filled notes exist, and `TODO.md` says whether the calculated lengths were replaced.
6. [ ] **AGENT** — Change the published cut lengths only from those measured notes. _(blocked by step 5)_
   - **Done when:** the guide, the cut list and `plans/001-shelter-cot/README.md` cite the same build and no longer present a replaced calculated length as the cut.
