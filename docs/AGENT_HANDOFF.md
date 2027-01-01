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

- **Session**: 2027-01-01, food notes.
- **Changes**: This branch adds printable food notes at `/adopters/food/` as FR-029. A family prints the sheet and writes what the shelter already said about food. The page is not a feeding plan and not veterinary advice. It names no food, sets no amount, and sets no schedule. It stores nothing.
- **Requirement ids**: FR-029 is defined on this branch. FR-020, FR-025 through FR-028, and FR-031 through FR-033 stay reserved for closed pull requests that used them.
- **Verification**: `bash scripts/test-site.sh` passes: 19 pages checked, 81 browser tests, every smoke check. A browser walkthrough covered the home-page link, the six notes, keyboard use, print, reload, the related page links, the first-weeks checklist, and the 375px heading. The constitution checks that CI runs pass locally.
- **Release**: `VERSION` stays 0.2.0. The notes are listed under Unreleased. No tag or release was made. Cutting a release is the maintainer's decision, and several earlier Unreleased features are still waiting on review.
- **Open follow-ups**: No pull requests were open at the start of this session. Prevention, vaccine papers, and town registration are still first-weeks questions with no printable sheet. The shelter and officer reviews for each sheet are in `TODO.md`.

## Next Steps

**Human action required:** steps 1 and 3.

1. [ ] **HUMAN** — Review and merge the pull request for `cursor/project-feature-completeness-assessment-2596`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/adopters/food/ shows the food notes and still says the page is not a feeding plan.
3. [ ] **HUMAN** — Ask a shelter counselor or veterinarian to fill `/adopters/food/` from what they already tell families.
   - **Why a human:** the page cannot hear what a shelter already says about food.
   - **You need:** the published sheet, a printer, and one counselor or veterinarian.
   - **Procedure:**
     1. Print `/adopters/food/`.
     2. Copy only what that person already says. Leave a line empty when they do not have it.
     3. Do not write a home address, a phone number, or a family name on a copy that might be posted.
     4. Note which lines stayed empty. Do not post names or numbers on a public issue.
   - **Done when:** the filled sheet exists, and `TODO.md` says which lines stayed empty.
4. [ ] **AGENT** — Change the sheet only from that review. Do not add a food name, an amount, or a schedule before it. _(blocked by step 3)_
   - **Done when:** each change cites the review it came from.
5. [ ] **AGENT** _(suggestion)_ — After this pull request is reviewed, prevention, vaccine papers, and town registration are the remaining first-weeks questions with no printable sheet.
   - **Done when:** the next session either records why it chose a different gap, or adds one of those sheets against current main.
