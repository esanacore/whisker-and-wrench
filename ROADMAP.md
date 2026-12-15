# Roadmap

## Done

- 2026-10-16: Public repo (esanacore/whisker-and-wrench), MIT for code, CC BY-NC 4.0 for plans, engineering constitution adopted.
- 2026-10-16: Static site for whiskerandwrench.com (home, plans index, Plan 001 at `/plans/001-shelter-cot/`), CI with HTML validation and link checks, deploy workflow for Cloudflare Pages.
- 2026-10-22: Site live at https://whiskerandwrench.com.

## Website next steps

1. Decide on `www` and the extra domains (whiskerandwrench.org, whiskerwrench.com) as redirects.
2. Ask shelters to try the fundraising starter and the donor update sheet with a sample budget, an appeal, and numbers from their own records.
3. Turn on Cloudflare Web Analytics (cookie-free) once there's traffic worth measuring.

## Furniture plan series

| # | Plan | Notes | Status |
|---|------|-------|--------|
| 001 | PVC Shelter Cot, medium | Raised dog bed, 1" Sch 40, standard tees/elbows. Size check records a spot. Small and large are not published. | Draft, needs a test build |
| 002 | Kitty Cot | Small raised bed that fits a cat kennel. Measuring sheet only, no cut list | Measure first |
| 003 | Modular Cat Tower | Fit sheet for one room. No pipe lengths, shelf sizes, or weight rating until a room is measured and a test tower is built | Fit sheet |
| 004 | Play Yard Platform | Run sheet for one outdoor run. No pipe lengths, platform height, or weight rating until a run is measured and a test platform is built | Run sheet |
| 005 | Raised Feeding Stand | Station sheet for one feeding spot. No pipe lengths, stand height, bowl count, or weight rating until a spot is measured and a test stand is built | Station sheet |

Also: small and large versions of 001 are not published. Only B, C, and fabric lengths would change, and the size check does not set them.

### Next steps for plans

1. Build Plan 001, measure actual fitting depths, correct cut lengths, photograph it. The size check at `/plans/001-shelter-cot/size/` records whether the medium draft fits a spot. It does not set B, C, or fabric lengths. Do not publish a small or large cut list from it.
2. Load-test it (target weight TBD) and record results in the plan README.
3. Price the parts list at a real store.
4. Turn the guide renderer (isometric SVG in guide.html) into a reusable template so new plans are mostly data.

## Software

The dispatch to intake preview at `/software/` lets staff rehearse a field-to-shelter receipt and a repeatable intake delay using one fictional case. The adopter preview at `/adopters/` lists questions for the first weeks after a fictional adoption and does not give care instructions. Three printable sheets hold what a shelter already says: `/adopters/paperwork/` (not a contract), `/adopters/training/` (not a training program), and `/adopters/insurance/` (not a policy, a quote, or a referral). The broader product direction still depends on field research.

1. Interview Mom (ACO, Town of Babylon NY) about a day of animal control work: calls, dispatch, field visits, records, licensing, what software they use now and what's painful.
2. Talk to 3 to 5 shelters about what they'd pay for.
3. Decide: adopter app first (integrating with existing systems) vs admin/field app first.
4. Spike integrations: Animal Shelter Manager (open source), Shelterluv, Petfinder.
5. Write a product brief. App code can live in this repo (constitution already set up) or a new one with the same submodule.
