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

- **Session**: 2026-12-13, insurance notes.
- **Changes**: Added `/adopters/insurance/`, a six-note printable sheet. It is not a policy, a quote, or a referral, and it stores nothing.
- **Verification**: Declared site suite, including the new browser spec, axe, and the 375px check.
- **Release**: Leave the change under Unreleased. Do not cut a version in this pull request. Pull request 23 already prepares 0.2.0 notes.
- **Open follow-ups**: Someone who already talks with families fills the sheet from what they already say. The size-check branch still has no pull request. Do not rebuild it. Pull request 43 already covers training notes.

## Next Steps

**Human action required:** steps 1 and 3.

1. [ ] **HUMAN** — Review and merge this pull request.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/adopters/insurance/ shows the sheet.
3. [ ] **HUMAN** — Fill the printed sheet from what one shelter already tells families about pet insurance, and keep the paper at home or at the shelter.
   - **Why a human:** the page cannot hear what a shelter already says, and a company or a price written before that review would be a guess. Selling insurance needs a license this project does not have.
   - **You need:** the published sheet, a person at the shelter who already talks with families about this, and a quiet place to write.
   - **Procedure:**
     1. Open `/adopters/insurance/` and print the sheet.
     2. Fill every blank from what that person already says. Leave a line empty when they do not say it.
     3. Keep the paper at home or at the shelter. Do not post names, policy numbers, or card numbers on a public issue.
   - **Done when:** the filled sheet exists and no company, price, or recommendation has been added to the page.
4. [ ] **AGENT** — Turn the reviewer's notes into form fields only after that review. _(blocked by step 3)_
