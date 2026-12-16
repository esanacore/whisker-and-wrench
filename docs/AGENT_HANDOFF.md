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

- **Session**: 2026-12-16, redraw the plate for the combined site.
- **Changes**: `docs/drawings/plate.svg` is marked for version 0.2.0. Numerals 28, 30, and 32 are the prep sheets, the adopter pages, and the donor update. The cot stays dashed. No cut length, fee, or amount was added. `scripts/test-site.sh` checks the new numerals.
- **Left alone**: Pull request 47's size check. No new site page.
- **Conflict**: Pull request 47 also edits the plate caption and the key. Keep 28, 30, and 32 from this branch if the two are merged.

## Next Steps

**Human action required:** steps 1 and 3.

1. [ ] **HUMAN** — Review and merge the pull request for `cursor/plate-combined-site`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions runs the site checks. _(blocked by step 1)_
   - **Done when:** the site workflow on main is green. The plate is in the repository, not a page on the public site.
3. [ ] **HUMAN** — If pull request 47 is still open when this one merges, resolve the plate conflict by keeping numerals 28, 30, and 32 and the version 0.2.0 caption. Add the size-check words to numeral 12 only if that page is in the merged tree.
   - **Why a human:** choosing which drawing survives a conflict is the maintainer's decision.
   - **You need:** this pull request and pull request 47.
   - **Procedure:**
     1. Open both diffs of `docs/drawings/plate.svg` and `docs/drawings/README.md`.
     2. Keep the drawn sheets for 28, 30, and 32.
     3. Keep "Drawn for version 0.2.0."
     4. Mention the size check in the key only when `/plans/001-shelter-cot/size/` is on the branch you are merging.
   - **Done when:** main shows numerals 28, 30, and 32 on the plate, and the caption does not say 0.1.0.
4. [ ] **AGENT** — Do not add another blank page, a cut list, or a second copy of these sheets. Change the plate again only when a part it shows is added, removed, or renamed. _(blocked by step 1)_
   - **Done when:** the next change that adds or removes a drawn part updates `plate.svg` and the key together.
