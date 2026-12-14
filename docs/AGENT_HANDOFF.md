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

- **Session**: 2026-12-09, donor update sheet for the fundraising kit.
- **Changes**: Added `/shelters/donor-update/` (FR-019). A shelter can print six checks, copy its own dollar amounts and counts, and list photos to take. The sheet has no sample amounts and saves nothing in the browser.
- **Verification**: `bash scripts/test-site.sh` passed (8 pages, 30 browser tests). Requirements traceability and the secrets sweep were run in the same session.
- **Release**: Keep the change in Unreleased. Do not tag a release from this branch.
- **Open follow-ups**: A shelter still needs to try the sheet with its own records. Pull requests 23, 29, 32, 33, 34, and 37 already cover other thin features and were left alone.

## Next Steps

**Human action required:** steps 1 and 3.

1. [ ] **HUMAN** — Review and merge the donor update pull request after the required checks pass.
   - **Why a human:** Merging publishes the sheet, and that approval belongs to the maintainer.
   - **Done when:** The pull request is merged and the site check on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys main to Cloudflare Pages.
   - **Watch for:** The Site workflow on the merge commit. A red run means the sheet is not on whiskerandwrench.com yet.
3. [ ] **HUMAN** — Print the donor update sheet and fill it from one shelter's own quote and donation page. _(blocked by step 2)_
   - **Why a human:** Only the shelter knows its real figures, and only a person can say whether the lines match how they update donors.
   - **You need:** The live page at https://whiskerandwrench.com/shelters/donor-update/ after step 2, a written quote or sample budget, and the donation page the shelter already approves.
   - **Procedure:**
     1. Open the donor update sheet from the fundraising starter.
     2. Print it, or use the browser's print command.
     3. Copy the amounts and counts from those records onto the paper. Leave a line blank if you do not have that number.
     4. Take none of the photos yet if an animal, a face, a collar tag, or a case file would be in frame.
   - **Done when:** The shelter says the lines are enough, or names a missing line. Do not paste the filled sheet, donor names, or real amounts into a public issue.
4. [ ] **AGENT** _(suggestion)_ — If the shelter names a missing line, add that line and nothing else. Do not add sample amounts, a calculator, or another plan sheet.
