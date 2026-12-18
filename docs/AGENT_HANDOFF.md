# Agent Handoff

## Latest Handoff

- **Session**: 2026-12-18, blank shelf-price lines on the Plan 001 shopping list.
- **Changes**: Each of the ten supply rows shows "Shelf price" and a blank line, on screen and in print. The line is not a field and is not stored. The $40–55 figure stays an estimate. No store price was added. FR-025. The plate figure is unchanged. Numeral 24 in the key now mentions the blank line.
- **Verification**: `bash scripts/test-site.sh` passed: 16 pages valid, 0 broken links, 70 browser tests. The secrets sweep and `bash constitution/scripts/check_drawings.sh .` passed.
- **Release**: Not cut. `VERSION` stays 0.2.0. The change is listed under Unreleased.
- **Left open**: Pull request 47 (size check, FR-020) and pull request 48 (plate redraw). Do not rebuild either. Dependabot pull request 49 is a dependency bump.

## Next Steps

**Human action required:** steps 1, 3, and 4.

1. [ ] **HUMAN** — Review and merge the pull request for `cursor/project-feature-completeness-evaluation-b461`.
   - **Why a human:** merging is the maintainer's decision.
   - **Done when:** the pull request is merged and the site workflow on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys it to Cloudflare Pages. _(blocked by step 1)_
   - **Done when:** https://whiskerandwrench.com/plans/001-shelter-cot/#shopping-list shows a blank shelf-price line on each part and still calls $40–55 an estimate.
3. [ ] **HUMAN** — If pull request 48 is still open when this one merges, keep numeral 24's shelf-price sentence in `docs/drawings/README.md` along with numerals 28, 30, and 32 on the plate.
   - **Why a human:** choosing which drawing text survives a conflict is the maintainer's decision.
   - **You need:** this pull request and pull request 48.
   - **Procedure:**
     1. Open both diffs of `docs/drawings/README.md`.
     2. Keep numerals 28, 30, and 32 and the version 0.2.0 caption from pull request 48.
     3. Keep the sentence on numeral 24 that each part has a blank shelf-price line.
   - **Done when:** the key mentions the blank shelf-price line, and the plate caption does not say 0.1.0.
4. [ ] **HUMAN** — Price one medium cot at a Home Depot or Lowe's. Write each shelf price on the blank line. Replace the $40–55 estimate only with those prices.
   - **Why a human:** the page cannot read a shelf tag.
   - **You need:** the printed shopping list, a pen, and one trip to the store.
   - **Procedure:**
     1. Print `/plans/001-shelter-cot/#shopping-list`.
     2. Write the price printed on each shelf tag. Leave a tool blank if you already own it.
     3. Keep the receipt at the shelter. Do not post prices tied to a store visit, a person, or an animal on a public issue.
   - **Done when:** the filled list exists, and `TODO.md` records whether the $40–55 estimate was replaced.
5. [ ] **AGENT** — Change the published estimate only from those written prices. _(blocked by step 4)_
   - **Done when:** the home page, the guide, and `plans/001-shelter-cot/README.md` cite the same store trip and no longer present the old estimate as the price.
