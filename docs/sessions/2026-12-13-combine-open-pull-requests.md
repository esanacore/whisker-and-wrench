# Session: Combine the open feature pull requests

- **Date:** 2026-12-13
- **Agent:** Claude Fable 5.2 (Claude Code)
- **Branch / PR:** `integrate/open-feature-stack`
- **Topics:** integration, merge conflicts, pull requests 23 29 32 33 34 37 38 42 43 44, FR-012, FR-024, FR-020, shared files, page list
- **Related:** docs/AGENT_HANDOFF.md, docs/REQUIREMENTS_TRACEABILITY.md, the nine earlier session summaries in this folder, branch cursor/project-feature-evaluation-2f05

## Request

The maintainer asked for one branch that carries all ten open feature pull requests, so they can be reviewed and merged once instead of one at a time.

## Context

Ten feature pull requests were open. Each branched from the same commit on main (3b17b05) and each edited the same shared files: README, demo, changelog, roadmap, TODO, wiki, requirements, traceability, test plan, architecture, the home page, the plans list, the sitemap, the test page list and the smoke checks. Any pair conflicted in 10 to 16 files, so merging one would have blocked the other nine.

## Decisions

- Merge the branches in date order (23, 29, 32, 33, 34, 37, 38, 42, 43, 44) so their commits stay in history. Where two branches rewrote the same sentence or list, write one version that covers all of them. The feature files themselves are unchanged.
- Pull requests 23 and 29 both used FR-012. Pull request 23 keeps FR-012 because it also holds FR-013 and FR-014 next to it. The first-weeks checklist takes FR-024, the next free number. Its test title, smoke checks and session summary say so.
- FR-020 stays unassigned. The medium cot size check on branch `cursor/project-feature-evaluation-2f05` uses it.
- Keep `VERSION` 0.2.0 and the dated 0.2.0 changelog section from pull request 23. The nine later features go under Unreleased, as their own handoffs asked. No tag or release.
- The home page, plans page and demo each name the four plan sheets in one sentence and group the three printable adopter sheets, instead of repeating a paragraph per feature.
- Leave the size-check branch out. It has no pull request and has not been reviewed.

## Discoveries

- Each branch replaced the browser tests' page list with its own. The combined list has all 16 pages, so axe and the 375px check now cover every page together for the first time.
- Each plan-sheet branch added its own "no browser storage" check to `scripts/test-site.sh`. Combined, they needed their closing `fi` lines restored.
- Four branches each turned a "Planned" row in the plans list into a linked row. The combined list keeps the linked rows only.

## Outcome

`bash scripts/test-site.sh` passes on the combined branch: 16 pages valid, no broken links, 69 browser tests. The constitution checks that CI runs pass locally. Requirements: 29 listed, 29 verified.

## Open Questions

- Should the medium cot size check get a pull request, or be dropped?
- The 0.2.0 section is dated 2026-11-09 and was never tagged. The maintainer may want to release everything here as one version instead.
