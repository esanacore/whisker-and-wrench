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

- **Session**: 2026-12-29, field visit notes.
- **Changes**: Pull request 62 on `cursor/feature-evaluation-and-prioritization-569e` adds printable field visit notes at `/software/field-visit/` as FR-034. An officer prints the sheet and writes what they already do on a visit. The page is not a case record and not a dispatch procedure. It sets no required field, no custody rule, and no receiving location. It stores nothing.
- **Requirement ids**: FR-034 is new. FR-020 stays with pull request 47. FR-025 through FR-029 stay with pull requests 50, 52, 53, 54, and 55. FR-031, FR-032, and FR-033 stay with pull requests 59, 60, and 61.
- **Verification**: `bash scripts/test-site.sh` passes: 18 pages checked, 77 browser tests, every smoke check. A browser walkthrough covered the home-page link, the six notes, keyboard use, print, reload, the related page links, the dispatch walkthrough, and the 375px heading. The constitution checks that CI runs pass locally.
- **Release**: `VERSION` stays 0.2.0. The notes are listed under Unreleased. No tag or release was made. Cutting a release is the maintainer's decision, and several earlier Unreleased features are still waiting on review of open pull requests.
- **Open follow-ups**: Pull requests 47, 48, 50, 52, 53, 54, 55, 59, 60, and 61 are still open. Pull request 60 currently conflicts with main. The shelter and officer reviews for each sheet are in `TODO.md`.

## Next Steps

**Human action required:** steps 1, 3, and 4.

1. [ ] **HUMAN** — Review and merge the pull request for `cursor/feature-evaluation-and-prioritization-569e`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/software/field-visit/ shows the field visit notes and still says the page is not a case record.
3. [ ] **HUMAN** — If pull request 48 is still open when this one merges, keep numerals 28, 30, and 32 on the plate and mention the field visit notes with the other sheets left off the plate.
   - **Why a human:** choosing which drawing text survives a conflict is the maintainer's decision.
   - **You need:** this pull request and pull request 48.
   - **Procedure:**
     1. Open both diffs of `docs/drawings/README.md`.
     2. Keep numerals 28, 30, and 32 and the version 0.2.0 caption from pull request 48.
     3. Keep the sentence that `/software/field-visit/` is left off the plate with the other printable sheets.
   - **Done when:** the key mentions the field visit notes, and the plate caption does not say 0.1.0 if pull request 48 has merged.
4. [ ] **HUMAN** — Ask a field officer to fill `/software/field-visit/` from what they already do on a visit.
   - **Why a human:** the page cannot watch a real visit or hear what an officer already does.
   - **You need:** the published sheet, a printer, and one field officer.
   - **Procedure:**
     1. Print `/software/field-visit/`.
     2. Copy only what that officer already does. Leave a line empty when they do not have it.
     3. Do not write a real address, a phone number, a name from a live call, or a case file on a copy that might be posted.
     4. Note which lines stayed empty. Do not post names, addresses, or case records on a public issue.
   - **Done when:** the filled sheet exists, and `TODO.md` says which lines stayed empty.
5. [ ] **AGENT** — Change the sheet only from that review. Do not add a required field, a custody rule, a receiving location, or persistence before it. _(blocked by step 4)_
   - **Done when:** each change cites the review it came from.
6. [ ] **AGENT** _(suggestion)_ — After this pull request is reviewed, do not add another blank animal-control sheet unless an officer review asks for one.
   - **Done when:** the next session either records why it chose a different gap, or cites that review.
