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

- **Session**: 2026-12-10, Plan 001 medium cot size check.
- **Changes**: Added `/plans/001-shelter-cot/size/`. It asks whether the draft footprint fits a spot. It publishes no small or large cut list.
- **Verification**: `bash scripts/test-site.sh` passed (8 pages, 30 browser tests). Secrets sweep run with the commit.
- **Release**: Left in Unreleased. No version tag.
- **Open follow-ups**: A measured build of Plan 001, then a decision about small and large cuts. Do not invent those lengths.

## Next Steps

**Human action required:** steps 1 and 3.

1. [ ] **HUMAN** — Review and merge this pull request.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/plans/001-shelter-cot/size/ shows the size check.
3. [ ] **HUMAN** — Take the size check to one real kennel or run and fill it on paper.
   - **Why a human:** only a person with a tape and the spot can measure the floor. The page must not grow a cut list from a guess.
   - **You need:** the published size check, a tape measure, and the Plan 001 guide open so you can copy its draft footprint.
   - **Procedure:**
     1. Open the size check and step through all six checks.
     2. Write the measurements on the printed sheet. Leave B, C, and fabric blank.
     3. Keep the paper at the shelter. A public note can say only whether the medium draft fit.
   - **Done when:** one filled sheet exists on paper, and the site still has no small or large pipe lengths.
4. [ ] **AGENT** — After that sheet and a build-tested medium cot, decide whether a small or large plan is worth measuring. Still publish no guessed lengths. _(blocked by step 3)_
