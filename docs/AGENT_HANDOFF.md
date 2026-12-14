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

- **Session**: 2026-12-13, combining the open feature pull requests.
- **Changes**: Branch `integrate/open-feature-stack` merges pull requests 23, 29, 32, 33, 34, 37, 38, 42, 43 and 44 in date order. Each one branched from the same commit on main and edited the same shared files, so none could merge after another. The shared files (README, demo, changelog, roadmap, TODO, wiki, requirements, traceability, test plan, architecture, home page, plans list, test page list, smoke checks) now describe all ten features once.
- **Requirement ids**: Pull requests 23 and 29 both used FR-012. Pull request 23 keeps it. The first-weeks checklist is now FR-024. FR-020 is left for the medium cot size check.
- **Verification**: `bash scripts/test-site.sh` passes: 16 pages checked, 69 browser tests, every smoke check. The constitution checks that CI runs pass locally.
- **Release**: `VERSION` is 0.2.0, from pull request 23. The changelog keeps pull request 23's 0.2.0 section and lists the nine later features under Unreleased. No tag or release was made.
- **Open follow-ups**: Branch `cursor/project-feature-evaluation-2f05` (medium cot size check, FR-020) has no pull request and is not in this branch. The shelter reviews for each sheet are in `TODO.md`.

## Next Steps

**Human action required:** steps 1, 2, 4 and 5.

1. [ ] **HUMAN** — Review and merge the pull request for `integrate/open-feature-stack`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **HUMAN** — Close pull requests 23, 29, 32, 33, 34, 37, 38, 42, 43 and 44 as replaced by the combined one. _(blocked by step 1)_
   - **Why a human:** closing someone's pull request is the maintainer's decision.
   - **Done when:** none of the ten is open.
3. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/adopters/ and https://whiskerandwrench.com/plans/005-feeding-stand/ show their pages.
4. [ ] **HUMAN** — Decide whether the medium cot size check on branch `cursor/project-feature-evaluation-2f05` should get a pull request.
   - **Why a human:** it is unreviewed work with no pull request, and whether the site needs it is a product decision.
   - **Done when:** the branch has a pull request or is deleted.
5. [ ] **HUMAN** — Take each printed sheet to one person who already does that work, as listed under the open items in `TODO.md`.
   - **Why a human:** the pages cannot hear what a shelter already says or measure a real kennel, room, run or feeding spot.
   - **You need:** the published site, a printer, and one shelter contact for each sheet.
   - **Procedure:**
     1. Print the sheet named in the `TODO.md` item.
     2. Fill it with that person from what they already do or say. Leave a line empty when they do not have it.
     3. Note which lines stayed empty. Do not post names, amounts, or policy numbers on a public issue.
   - **Done when:** each `TODO.md` review item is checked off or has a note saying who will do it.
6. [ ] **AGENT** — Turn reviewers' notes into changes to the sheets only after those reviews. _(blocked by step 5)_
   - **Done when:** each change cites the review it came from.
