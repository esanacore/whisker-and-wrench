# Whisker & Wrench

<!-- CONSTITUTION_START -->
[![Eric's Engineering Constitution](https://img.shields.io/badge/Eric's%20Engineering%20Constitution-Adopted-blue)](https://github.com/esanacore/engineering-constitution)
<!-- CONSTITUTION_END -->
[![Site](https://github.com/esanacore/whisker-and-wrench/actions/workflows/site.yml/badge.svg)](https://github.com/esanacore/whisker-and-wrench/actions/workflows/site.yml)

Tools, plans and software to help animal shelters and animal control. Website: [whiskerandwrench.com](https://whiskerandwrench.com).

Current version **0.2.0**.

## Current Capabilities

- **Website** (`site/`): home page, build plans index, 404 page. Plain HTML and CSS, no framework, dark mode, works on phones.
- **Plan 001: PVC Shelter Cot** (`plans/001-shelter-cot/`): an interactive, LEGO-style build guide for a raised dog cot made only from big-box plumbing parts. Served at `/plans/001-shelter-cot/`. Includes a volunteer shopping checklist and a print layout. Draft, not yet build-tested.
- **Plan 001: PVC Shelter Cot** (`plans/001-shelter-cot/`): an interactive, LEGO-style build guide for a raised dog cot made only from big-box plumbing parts. Served at `/plans/001-shelter-cot/`. Includes a printable shopping list for volunteers. Draft, not yet build-tested.
- **Plan 002: Kitty Cot measuring sheet** (`plans/002-kitty-cot/`): a printable sheet for recording one cat kennel before anyone designs the cot. Served at `/plans/002-kitty-cot/`. Not a build guide, and it has no pipe lengths.
- **Plan 003: Modular Cat Tower** (`plans/003-cat-tower/`): a fit sheet for the room a tower has to stand in. Served at `/plans/003-cat-tower/`. Not a build guide. No cut list, shelf size, or weight rating.
- **Plan 004: Play Yard Platform** (`plans/004-play-yard/`): a run sheet for the outdoor run a low platform has to sit in. Served at `/plans/004-play-yard/`. Not a build guide. No cut list, platform height, or weight rating.
- **Plan 005: Raised Feeding Stand** (`plans/005-feeding-stand/`): a station sheet for the feeding spot a raised stand has to fit. Served at `/plans/005-feeding-stand/`. Not a build guide. No cut list, stand height, or weight rating.
- **Automated checks**: every push builds the site, validates the HTML, checks internal and external links, and runs the engineering constitution's checks.
- **Auto-deploy**: pushes to `main` deploy to Cloudflare Pages once the checks pass.
- **Shelter fundraising starter** (`/shelters/#fundraising-starter`): estimate a target in whole US dollars and draft a donor appeal for raised beds.
- **Software preview** (`/software/`): walk through a fictional stray-dog call from field readiness to separate shelter receipt confirmation, with a delay and retry option. Case progress resets on refresh.
- **Shelter fundraising starter** (`/shelters/#fundraising-starter`): set a target and draft a donor appeal for raised beds.
- **Shelter fundraising starter** (`/shelters/#fundraising-starter`): set a target and draft a donor appeal for raised beds. The donor update sheet (`/shelters/donor-update/`) lists photos to take and leaves every stat line blank.
- **Software preview** (`/software/`): walk through a fictional stray-dog call with either a confirmed shelter handoff or a delay and retry. Case progress resets on refresh.
- **Adopter preview** (`/adopters/`): step through questions for the first weeks with a fictional adopted dog. It is a conversation checklist, not veterinary or legal advice, and it saves nothing.
- **Adoption paperwork sheet** (`/adopters/paperwork/`): print blank lines for the papers, fee, and signatures a shelter already uses. It is not a contract, and it saves nothing.
- **Training notes** (`/adopters/training/`): print blank lines for what a shelter already told a family about how this animal lives. It is not a training program, and it saves nothing.
- **Insurance notes** (`/adopters/insurance/`): print blank lines for what a shelter already said about pet insurance. The page is not a policy, a quote, or a referral, and it saves nothing.
- **Demo**: [demo.html](demo.html) is a one-file tour you can open from a clone; it's also live at [whiskerandwrench.com/demo.html](https://whiskerandwrench.com/demo.html).

```mermaid
flowchart LR
    plans["plans/*/guide.html or measure.html"] --> build["scripts/build-site.sh"]
    site["site/"] --> build
    build --> dist["dist/"] --> checks["HTML + link checks"] --> cf["Cloudflare Pages"]
```

## Quick Start

Supported platforms: Windows, macOS, Linux.

You need Git, Node.js 22+, Python 3, and Bash (Git Bash on Windows).

```bash
git clone --recurse-submodules https://github.com/esanacore/whisker-and-wrench.git
cd whisker-and-wrench
npm ci
npx playwright install chromium
```

The last line downloads the browser the tests use (once per machine).

## Run

Build the site into `dist/`, then serve it at http://localhost:8788.

<details>
<summary>Windows (PowerShell)</summary>

```powershell
bash scripts/build-site.sh
python -m http.server 8788 --directory dist
```

</details>

<details>
<summary>macOS and Linux</summary>

```bash
bash scripts/build-site.sh
python3 -m http.server 8788 --directory dist
```

</details>

You can also open `plans/001-shelter-cot/guide.html` straight in a browser. Use the arrow keys or swipe to step through. `plans/003-cat-tower/measure.html` opens the same way. It is a fit sheet, not a cut list.

## Test

Same command on every platform (use Git Bash on Windows):

```bash
bash scripts/test-site.sh
```

It builds `dist/`, validates every page with html-validate, checks every internal link and anchor, runs the link checker's own tests, then opens the site in headless Chromium (Playwright) to click through the Plan 001 steps, the dispatch to intake walkthrough, and the first-weeks checklist, check every page fits a 375px phone screen, and run axe accessibility checks. CI also checks external links with lychee. See `docs/TEST_PLAN.md`.
It builds `dist/`, validates every page with html-validate, checks every internal link and anchor, runs the link checker's own tests, then opens the site in headless Chromium (Playwright) to click through the Plan 001 steps, the Plan 002 measuring sheet, and the dispatch to intake walkthrough, check every page fits a 375px phone screen, and run axe accessibility checks. CI also checks external links with lychee. See `docs/TEST_PLAN.md`.
It builds `dist/`, validates every page with html-validate, checks every internal link and anchor, runs the link checker's own tests, then opens the site in headless Chromium (Playwright) to click through the Plan 001 steps, the Plan 003 fit sheet, and the dispatch to intake walkthrough, check every page fits a 375px phone screen, and run axe accessibility checks. CI also checks external links with lychee. See `docs/TEST_PLAN.md`.
It builds `dist/`, validates every page with html-validate, checks every internal link and anchor, runs the link checker's own tests, then opens the site in headless Chromium (Playwright) to click through the Plan 001 steps, the play yard run sheet, and the dispatch to intake walkthrough, check every page fits a 375px phone screen, and run axe accessibility checks. CI also checks external links with lychee. See `docs/TEST_PLAN.md`.
It builds `dist/`, validates every page with html-validate, checks every internal link and anchor, runs the link checker's own tests, then opens the site in headless Chromium (Playwright) to click through the Plan 001 steps, the Plan 005 station sheet, and the dispatch to intake walkthrough, check every page fits a 375px phone screen, and run axe accessibility checks. CI also checks external links with lychee. See `docs/TEST_PLAN.md`.

## Deploy

Push to `main`. GitHub Actions runs the checks and deploys with wrangler. One-time Cloudflare setup, rollback and DNS notes are in `docs/OPERATIONS.md`.

## Project Structure

<details>
<summary>Show the tree</summary>

```
README.md                     This file
CLAUDE.md                     Context for Claude Code sessions
ROADMAP.md                    Plan series and software roadmap
TODO.md / CHANGELOG.md        Living task list and release notes
site/                         Website source (home, plans index, CSS, headers)
demo.html                     Self-contained demo page (served at /demo.html)
plans/
  LICENSE                     CC BY-NC 4.0 for all build plans
  001-shelter-cot/            Plan 001: guide.html, guide.css, guide.js + README spec
  002-kitty-cot/              Plan 002: measure.html, measure.css, measure.js (no cut list)
  003-cat-tower/              Plan 003: measure.html, measure.css, measure.js (fit sheet, not a guide)
  004-play-yard/              Plan 004: measure.html run sheet, not a build guide yet
  005-feeding-stand/          Plan 005: measure.html station sheet, not a build guide yet
scripts/
  build-site.sh               Assemble dist/ from site/ and plans/
  test-site.sh                Full test suite
  check_links.py              Internal link checker
  serve-dist.mjs              Local server for dist/ (browser tests)
tests/browser/                Playwright stepper, mobile and axe tests
docs/
  business-model.md           Pricing, funding, nonprofit vs LLC notes
  research/                   Market research (furniture + software)
  product/app-vision.md       Admin + adopter app concept
  OPERATIONS.md               Deploy, rollback, Cloudflare setup
  ARCHITECTURE.md, TEST_PLAN.md, ...  Constitution docs
constitution/                 Engineering constitution (git submodule)
.github/workflows/            CI and deploy
```

</details>

## Documentation

- `ROADMAP.md`: what's next for plans and software.
- `docs/OPERATIONS.md`: deploys, rollback, Cloudflare and DNS.
- `docs/ARCHITECTURE.md`: how the site is put together.
- `docs/TEST_PLAN.md`: what's tested and known gaps.
- `docs/research/`, `docs/product/`, `docs/business-model.md`: background.

## Picking this up in Claude Code

```powershell
cd C:\Projects\whisker-and-wrench
claude
```

Claude Code reads `CLAUDE.md` automatically for context.

## Contributing

Built a plan? Found a mistake? [Open an issue](https://github.com/esanacore/whisker-and-wrench/issues). See `.github/CONTRIBUTING.md`.

## License

- **Code** (site scripts, CI, tooling): [MIT](LICENSE).
- **Build plans and guides** (everything in `plans/`, and the plan pages on the site): [CC BY-NC 4.0](plans/LICENSE). Build them, share them, adapt them for your shelter, just credit Whisker & Wrench and don't sell them.
