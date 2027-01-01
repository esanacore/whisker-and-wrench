# Changelog

All notable user-facing changes to this project should be documented in this file.

This project follows semantic versioning.

## Unreleased

### Added

- First weeks home checklist at `/adopters/`. A new pet parent can step through food, grooming, prevention, vaccine papers and town registration for a fictional adopted dog, then review the questions to confirm. The page gives no product names or doses and saves nothing.
- Plan 002 Kitty Cot measuring sheet at `/plans/002-kitty-cot/`. It walks through where to measure a cat kennel and prints a blank log. It is not a build guide and has no pipe lengths.
- Plan 003 fit sheet at `/plans/003-cat-tower/`. A volunteer can record the floor, the overhead clearance, the path in, how the room is cleaned, and which cats will use a modular cat tower. It is not a build guide, and it has no cut list, shelf size, or weight rating.
- Plan 004 run sheet at `/plans/004-play-yard/`. A volunteer can record the ground, the gate, the weather, how the run is cleaned, and which dogs will use a play yard platform. It is not a build guide, and it has no cut list, platform height, or weight rating.
- Plan 005 station sheet at `/plans/005-feeding-stand/`. A volunteer can record the bowls, who eats there, the floor, the water, and how that spot is cleaned. It is not a build guide, and it has no cut list, stand height, or weight rating.
- Donor update sheet at `/shelters/donor-update/`. Shelters print it, copy dollar amounts and counts from their own records, and list the photos to take. The sheet has no sample amounts and saves nothing in the browser.
- Adoption paperwork sheet at `/adopters/paperwork/`. A shelter prints it and writes the papers, fee, and signatures its own process already uses. It is not a contract and it stores nothing.
- Training notes at `/adopters/training/`. A family or counselor prints the sheet and writes what the shelter already said about how this animal lives. It is not a training program and it stores nothing.
- Insurance notes at `/adopters/insurance/`. A family prints the sheet and writes what the shelter already said. It is not a policy, a quote, or a referral, and it stores nothing.
- Food notes at `/adopters/food/`. A family prints the sheet and writes what the shelter already said about food. It is not a feeding plan and not veterinary advice. It names no food, sets no amount, and sets no schedule, and it stores nothing.
- Grooming notes at `/adopters/grooming/`. A family prints the sheet and writes what the shelter already said about grooming. It is not a grooming guide and not veterinary advice. It names no product and sets no schedule, and it stores nothing.
- Field visit notes at `/software/field-visit/`. An officer prints the sheet and writes what they already do on a visit. It is not a case record and not a dispatch procedure. It sets no required field, no custody rule, and no receiving location, and it stores nothing.
- Plate in `docs/drawings/`: a one-page, patent-style drawing of the main parts with a numbered key. The cot is drawn dashed because it is not build-tested yet (Engineering Constitution 1.57.0, ADR-0008).

## 0.2.0 - 2026-11-09

### Added

- Separate field readiness and shelter receipt actions in the dispatch preview, with retry when intake cannot confirm receipt.
- Browser-only fundraising target estimator for whole US dollars.
- Keyboard-accessible cot shopping checklist with progress and reset. The print layout keeps the supply list and omits checklist controls.
- Intake-delay and retry path in the dispatch preview. The sample shows who retains custody until the receiving shelter confirms the handoff.
- Fundraising starter with a budget prompt, sample donor appeal and link to the cot shopping list.
- Print layout and print button for the Plan 001 shopping list.

- Dispatch to intake software preview at `/software/`. Step through a fictional stray-dog call, review the shelter intake handoff, and restart the sample.

- "For shelters" page at `/shelters/`: what we help with, sliding-scale pricing, the fund-it-yourself model with a fundraising kit, and the steps to work together. Linked from the nav on every page.
- Website for whiskerandwrench.com: home page, build plans index, 404 page, shared styles matching the Plan 001 guide, security headers, sitemap.
- Plan 001 (PVC Shelter Cot) guide served at `/plans/001-shelter-cot/`, with a breadcrumb back to the site.
- CI: HTML validation, internal and external link checks, requirement smoke checks, and the engineering constitution's checks.
- Deploy workflow for Cloudflare Pages on pushes to `main`.
- Licenses: MIT for code, CC BY-NC 4.0 for build plans.
- Demo page at `/demo.html`: a single self-contained file that shows what Whisker & Wrench makes, with a three-step simulated stepper, labelled as such.
- Open Graph share image (`/assets/og.png`) and `og:`/Twitter card tags on every page, so links posted on social media show the mascot and tagline.
- Real content in `docs/SETUP.md`, `docs/COMMAND_REFERENCE.md` and `docs/TROUBLESHOOTING.md` (they were constitution placeholders).
- Browser tests in CI: Playwright clicks through every Plan 001 step and checks each page fits a phone screen, and axe checks every page for accessibility problems.

### Changed

- New "Pegboard & Paws" look across the site and the Plan 001 guide: kraft pegboard background, riveted metal-plate cards, poster headlines (Big Shoulders Display) with cute Fredoka accents, caution-stripe callouts, shipping-tag notes, and a dark charcoal-pegboard mode.
- New mascot logo: a grey cat in front of a wrench on a cream badge. Used as the favicon, header logo and home page art.

### Fixed

- Plan 001 guide is now valid HTML (explicit head and body, no empty heading).
- Plan 001 guide now has a `<main>` landmark, so screen reader users can jump straight to the content.

### Removed

### Security

- Content-Security-Policy no longer allows `'unsafe-inline'` for scripts or styles. The Plan 001 guide's CSS and JS moved from inline blocks to `guide.css` and `guide.js`, and a smoke check now fails the build if any page gets inline code. `demo.html` alone keeps a relaxed rule because it must be one file.
- CSP allows Cloudflare Web Analytics (`static.cloudflareinsights.com` script, `cloudflareinsights.com` connect), which Pages injects on every page. Cookie-free, no personal data.
