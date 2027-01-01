# TODO

This file is the living roadmap for the project.

Keep entries specific, actionable, and current.

## Features

- [ ] Redraw `docs/drawings/plate.svg` for the combined site. It was drawn for version 0.1.0, before the plan sheets, the adopter pages and the donor update sheet existed, and it still says 0.1.0.
- [ ] Use the [facilitator guide](docs/product/dispatch-walkthrough.md) with an officer and shelter intake staff. Record missing fields, intake exceptions and which system owns each record before adding persistence.
- [ ] Ask a shelter educator or veterinarian to review the first-weeks checklist at `/adopters/` before any care instructions are added. Until then it stays a list of questions.
- [ ] Ask a shelter adoption counselor to fill `/adopters/paperwork/` from the agreement they already use, and note which blank lines they leave empty.
- [ ] Ask a shelter counselor or foster to fill `/adopters/training/` from what they already tell families, and note which blank lines they leave empty.
- [ ] Ask someone who already talks with families about pet insurance to fill `/adopters/insurance/` from what they already say, and note which blank lines they leave empty. Do not add a company, a price, or a recommendation before that review.
- [ ] Ask a shelter counselor or veterinarian to fill `/adopters/food/` from what they already tell families, and note which blank lines they leave empty. Do not add a food name, an amount, or a schedule before that review.
- [ ] Ask a shelter counselor, foster, or groomer to fill `/adopters/grooming/` from what they already tell families, and note which blank lines they leave empty. Do not add a product name or a schedule before that review.
- [ ] Ask a field officer to fill `/software/field-visit/` from what they already do on a visit, and note which blank lines they leave empty. Do not add a required field, a custody rule, or a receiving location before that review. Do not add persistence before an officer reviews the dispatch walkthrough.

- [ ] Decide on `www.whiskerandwrench.com` and the extra domains as redirects to the apex.
- [ ] Ask a shelter to test the fundraising estimator and the donor update sheet with a sample budget, an appeal, and numbers from their own records, then refine the prompts and the whole-dollar assumption.
- [ ] Set up hello@whiskerandwrench.com with Cloudflare Email Routing (forwards to Eric's Gmail; adds 3 MX + 1 SPF TXT record, approved 2026-10-26), then swap it into `/shelters/#contact`. Steps in `docs/OPERATIONS.md`.
- [ ] Turn the Plan 001 guide renderer into a reusable template so new plans are mostly data (see ROADMAP).
- [ ] Measure one real cat kennel with the Plan 002 sheet and keep the numbers with the shelter. Do not write a Kitty Cot cut list until that sheet exists and a test cot has been built.
- [ ] Keep Plan 003 a fit sheet until someone measures a real room and a test tower is built. Do not add shelf sizes, pipe lengths, or a weight rating before that.
- [ ] Keep Plan 004 a run sheet until someone measures a real outdoor run and a test platform is built. Do not add a platform height, pipe lengths, or a weight rating before that.
- [ ] Keep Plan 005 a station sheet until someone measures a real feeding spot and a test stand is built. Do not add a stand height, a bowl count, pipe lengths, or a weight rating before that.

## Technical Debt

- [x] `demo.html` is a real self-contained demo (simulated 3-step stepper, links to the live guide), served at `/demo.html`.
- [ ] `.constitution-bootstrap/` holds the bootstrap report and merge templates. Delete once Eric is happy the merges are done.
- [ ] The first three commits predate the Conventional Commits rule. Leave as is (rewriting pushed history isn't worth it).
- [x] CSP no longer allows `'unsafe-inline'`. Guide CSS/JS live in `guide.css`/`guide.js`; a smoke check blocks new inline code.

## Refactoring

- [ ] Shared header and footer are copied into each page in `site/`. If pages grow past a handful, add a tiny include step to `scripts/build-site.sh`.

## Testing

- [x] GAP-001: Playwright smoke test clicks through every Plan 001 step and checks 375px layout on every page (`tests/browser/smoke.spec.mjs`).
- [x] GAP-002: axe accessibility checks on every page in CI (`tests/browser/a11y.spec.mjs`). Fixed the one issue it found (Plan 001 had no `<main>`).
- [ ] GAP-003: browser tests are Chromium only and don't catch pixel-level looks. Consider adding WebKit (iPhone Safari) and screenshot comparisons once the design settles.

## Documentation

- [x] Filled in `docs/SETUP.md`, `docs/COMMAND_REFERENCE.md` and `docs/TROUBLESHOOTING.md`.

## Nice-to-Have

- [x] Cloudflare Web Analytics (cookie-free): Pages injects the beacon; the CSP allows it since 2026-11-01. View stats in the Cloudflare dashboard under Web Analytics.
- [x] Open Graph image for link previews (`site/assets/og.png`, rendered from a small HTML template with Playwright; re-render if the tagline or mascot changes).
