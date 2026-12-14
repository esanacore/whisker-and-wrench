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

- **Session**: 2026-12-08, Plan 005 feeding station sheet.
- **Changes**: Added a printable station sheet at `/plans/005-feeding-stand/` (FR-018). It records one real feeding spot. It is not a build guide and it sets no pipe length, stand height, bowl count, or weight rating.
- **Verification**: Declared site suite (`bash scripts/test-site.sh`), requirements traceability, and the secrets sweep.
- **Release**: Left in Unreleased. This is a prep sheet, not a finished plan, and the maintainer merges it.
- **Open follow-ups**: Do not turn Plan 005 into a guide until a person has filled the sheet at a real spot and a test stand has been built. Leave open pull requests #23, #29, #32, #33, and #34 alone unless a review finds a gap. Cloudflare Email Routing still needs Eric's approval before the contact address changes.

## Next Steps

**Human action required:** steps 1 and 3.

1. [ ] **HUMAN** — Review and merge this pull request after the required checks pass.
   - **Why a human:** merging publishes the sheet, and that is the maintainer's decision.
   - **Done when:** the pull request is merged and CI on the default branch is green.
2. [ ] **AUTOMATED** — Validate and deploy the site from main.
3. [ ] **HUMAN** — Print the station sheet and fill it in at one real feeding spot. Keep the paper at the shelter.
   - **Why a human:** only someone at the shelter can measure the bowls, the floor, and the cleaning routine, and the notes can identify that shelter's setup.
   - **Done when:** the filled sheet is stored at the shelter and has not been posted on a public issue.
4. [ ] **AGENT** — Leave Plan 005 as a station sheet until that paper exists and a test stand has been built against it. Do not add pipe lengths, a stand height, a bowl count, or a weight rating before then.
