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

- **Session**: 2026-12-15, Plan 001 medium cot size check.
- **Changes**: `/plans/001-shelter-cot/size/` is a six-check sheet. It asks whether the medium draft footprint fits a spot. It is not a small or large plan, sets no pipe length, fabric size, or weight rating, and stores nothing. The sheet was ported from `cursor/project-feature-evaluation-2f05` onto current main. That older commit was not cherry-picked, because it rewrote shared files the combine has since replaced.
- **Requirement**: FR-020. The reader copies the draft footprint from the Plan 001 guide. Do not print those figures on the size sheet.
- **Plate**: The key and the caption now say version 0.2.0. Numeral 10 includes the plan sheets and adopter pages. Numeral 12 includes the size check. The figure is unchanged. The cot stays dashed.
- **Verification**: `bash scripts/test-site.sh` passed: 17 pages valid, 0 broken links, 73 browser tests. Secrets sweep found nothing. The drawings check passed.
- **Release**: `VERSION` stays 0.2.0. This sheet is listed under Unreleased with the other sheets that are not tagged yet.

## Next Steps

**Human action required:** steps 1, 3, and 4.

1. [ ] **HUMAN** — Review and merge the pull request for `cursor/project-feature-completeness-evaluation-fd08`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/plans/001-shelter-cot/size/ shows the size check.
3. [ ] **HUMAN** — Delete branch `cursor/project-feature-evaluation-2f05` once this pull request is merged. _(blocked by step 1)_
   - **Why a human:** deleting a branch is the maintainer's decision.
   - **Done when:** that branch is gone from the remote, or you have written down why it should stay.
4. [ ] **HUMAN** — Fill the size check at one real spot, then build and measure the medium cot, before anyone publishes a small or large cut list.
   - **Why a human:** the page cannot measure a kennel or glue pipe.
   - **You need:** the published size check, a tape, the Plan 001 guide, and the parts for one medium cot.
   - **Procedure:**
     1. Print `/plans/001-shelter-cot/size/`.
     2. Copy the footprint and bed height from the guide onto the paper. Measure the spot. Leave B, C, and fabric blank.
     3. Build the medium cot, measure the real fitting depths, and keep those notes with the sheet.
     4. Do not post measurements, place names, or a dog's name on a public issue.
   - **Done when:** the filled sheet and the measured cot exist, and `TODO.md` says whether a small or large cut list is still wanted.
5. [ ] **AGENT** — Change cut lengths only from those measured notes. _(blocked by step 4)_
   - **Done when:** the guide cites the build, and any new length replaces the calculated one in the guide and the plan README together.
