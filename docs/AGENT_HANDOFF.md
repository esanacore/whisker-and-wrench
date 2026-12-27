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

- **Session**: 2026-12-27, dispatch review notes.
- **Changes**: Added printable review notes at `/software/review/` (FR-032). A field officer and an intake worker can write what the fictional walkthrough showed, compared with the process they already use. The page is not a case record and not a dispatch procedure. It stores nothing.
- **Requirement ids**: FR-032 is new. FR-020 and FR-025 through FR-031 stay with open pull requests 47, 50, 52, 53, 54, 55, 58, and 59.
- **Verification**: `bash scripts/test-site.sh` passes: 17 pages checked, 73 browser tests, every smoke check. A browser pass covered the home link, the six notes, keyboard, print, shelters link, reload, and 375px layout.
- **Release**: `VERSION` stays 0.2.0. The changelog lists this sheet under Unreleased with the other unreleased pages. No tag or release was made, because those pages are still waiting on maintainer review.
- **Open follow-ups**: An officer still has to fill the sheet. Persistence waits on that review. Open pull requests 47, 48, 50, 52, 53, 54, 55, 58, and 59 were left alone.

## Next Steps

**Human action required:** steps 1, 2, 4 and 5.

1. [ ] **HUMAN** — Review and merge the pull request for `cursor/project-feature-completeness-evaluation-93b4`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **HUMAN** — Review the other open feature pull requests (47, 48, 50, 52, 53, 54, 55, 58, 59) and merge or close each one.
   - **Why a human:** merging or closing a pull request is the maintainer's decision.
   - **Done when:** each of those pull requests is merged or closed.
3. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/software/review/ shows the review notes.
4. [ ] **HUMAN** — Print `/software/review/` and fill it with a field officer and an intake worker after they run the fictional walkthrough.
   - **Why a human:** the page cannot hear what those roles already do, and a required field written before that review would be a guess.
   - **You need:** the published site, a printer, one field officer, and one intake worker.
   - **Procedure:**
     1. Run both paths on `/software/` with those two people.
     2. Fill the review notes from what they already do. Leave a line empty when they do not have it.
     3. Note which lines stayed empty. Do not post names, addresses, or case records on a public issue.
   - **Done when:** the `TODO.md` review item for `/software/review/` is checked off or has a note saying who will do it.
5. [ ] **HUMAN** — Take each other printed sheet to one person who already does that work, as listed under the open items in `TODO.md`.
   - **Why a human:** the pages cannot hear what a shelter already says or measure a real kennel, room, run or feeding spot.
   - **Done when:** each remaining `TODO.md` review item is checked off or has a note saying who will do it.
6. [ ] **AGENT** — Turn reviewers' notes into changes to the sheets only after those reviews. Do not add persistence before the dispatch review. _(blocked by step 4)_
   - **Done when:** each change cites the review it came from.
