# Session: Plan 005 feeding station sheet

- **Date:** 2026-12-08
- **Agent:** Cursor Grok 4.7 (scheduled feature review)
- **Branch / PR:** feat/feeding-stand-station-sheet
- **Topics:** feeding stand, plan 005, station sheet, FR-018, measure.html, plans/005-feeding-stand
- **Related:** FR-018. Earlier open pull requests cover FR-012 through FR-017 and are left alone.

## Request

List the current project features, judge how complete each one is, and improve the weakest. If they were equal in breadth, judge importance against the product. Follow the engineering constitution. Open a pull request for manual approval.

## Context

On main, the live site has a home page, a plans index, Plan 001's draft cot guide with a printable shopping list, a shelters page with a fundraising starter, a fictional dispatch-to-intake preview with a delay and retry, and a one-file demo. Plans 002, 003, 004, and 005 were still names on the plans index. Open pull requests already add an adopter checklist (#29), a Kitty Cot measuring sheet (#32), a cat tower fit sheet (#33), and a play yard run sheet (#34). Pull request #23 adds shelter receipt and planning tools. Those were not rebuilt. Plan 001 still needs a real build before its cut list can change. Dispatch still needs an officer review before any persistence. The contact address still needs Cloudflare Email Routing, which changes DNS.

## Decisions

- Plan 005, the raised feeding stand, is the weakest feature that does not already have an open pull request. The other name-only plans are equal in breadth on main, and each already has a prep sheet waiting for review.
- The supplement is a station sheet, not a build guide. It records bowls, who eats, the floor, the water, and how the spot is cleaned. It sets no pipe length, stand height, bowl count, or weight rating, because no test stand has been built.
- The requirement ID is FR-018. FR-012 through FR-017 stay unused on this branch so the open pull requests can keep the IDs they already use.
- Notes stay on paper. The page uses no browser storage, and it tells the volunteer not to post a filled sheet on a public issue.

## Discoveries

- The plans index, the Plan 001 guide, and the roadmap all described Plan 005 as a two-bowl stand. That count was a guess. The sheet asks the shelter to write the real count instead.
- The build already had a pattern, on unmerged branches, for serving `measure.html` at `/plans/<plan>/` when a folder has no `guide.html`. This branch adds that copy step on main's build script.

## Outcome

Added `/plans/005-feeding-stand/` as a printable six-check station sheet, linked from the plans index, the Plan 001 series list, the home page, the demo, and the sitemap. Tests cover the walkthrough, the keyboard, the print layout, the absence of invented sizes, and the rule that nothing is stored in the browser. `bash scripts/test-site.sh` passed: 8 pages valid, 0 broken links, 31 browser tests. The secrets sweep passed. No guide, cut list, or shopping list was added.

## Open Questions

- What bowl count, stand height, and floor size does one real shelter feeding spot actually need? That answer belongs on the paper sheet, not in this repo, until a test stand is built against it.
- Whether the open prep-sheet pull requests for plans 002, 003, and 004 should merge before or with this one is the maintainer's call. They edit some of the same docs.
