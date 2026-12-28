# Architecture

This document provides a high-level overview of how this project is wired and organized.

## System Overview

Today Whisker & Wrench is a static website plus build plans. There is no
server, database or user data. The dispatch to intake preview in `site/software/` rehearses one admin workflow
with a fixed fictional case. Named transitions separate field readiness from shelter receipt and cover a delay and retry. The preview keeps progress in memory and makes no case requests.
The fundraising estimator computes locally, and the cot checklist uses the shopping list rows without storing check state.
The donor update sheet at `site/shelters/donor-update/` is a printable checklist. It keeps the current check in memory only and stores no amounts.
The adopter preview in `site/adopters/` steps through questions for a fictional adopted dog and keeps that progress in memory too.
Plans 002 to 005 (`plans/002-kitty-cot/`, `plans/003-cat-tower/`, `plans/004-play-yard/`, `plans/005-feeding-stand/`) are sheets to fill in, not guides. Each keeps the current line in memory and stores nothing in the browser.
`site/adopters/paperwork/`, `site/adopters/training/`, `site/adopters/insurance/` and `site/adopters/grooming/` are printable sheets for what a shelter already uses or says. Each steps through blank lines and stores nothing. They are not a contract, a training program, a policy, quote, or referral, or a grooming guide.
`site/plans/001-shelter-cot/build-day/` is a printable sheet for a volunteer build of the medium cot. It is not a cut list. It sets no store price and no weight rating, and it stores nothing. The folder lives under `site/` because the build copies `guide.html` over `dist/plans/001-shelter-cot/index.html`.
See `docs/product/app-vision.md` for the broader product research.

## Component Diagram

```mermaid
flowchart LR
    plans["plans/*/guide.html<br/>or measure.html"] --> build
    site["site/<br/>(home, plans index, CSS)"] --> build
    build["scripts/build-site.sh"] --> dist["dist/"]
    dist --> tests["scripts/test-site.sh<br/>html-validate + link check<br/>Playwright + axe"]
    tests --> lychee["lychee<br/>(external links, CI)"]
    lychee --> deploy["wrangler pages deploy<br/>(push to main only)"]
    deploy --> cf["Cloudflare Pages<br/>whiskerandwrench.com"]
```

## Data Flow

1. Authors edit `site/` pages, `demo.html`, a plan's `guide.html`, `guide.css` and `guide.js`, or a not-yet-a-guide plan's `measure.html`, `measure.css` and `measure.js`.
2. `scripts/build-site.sh` copies `site/` to `dist/`, `demo.html` to `dist/demo.html`, and each
   `plans/<plan>/guide.html` to `dist/plans/<plan>/index.html` with its `guide.css` and `guide.js` beside it.
   When a plan has `measure.html` and no guide, that file is served at `/plans/<plan>/` instead.
3. CI tests `dist/`, then uploads it to Cloudflare Pages on pushes to `main`.
4. Visitors get plain static files. Guides run a small script in the
   browser (the step-by-step viewer); Plan 001 stores the current step number
   in `localStorage`. The sheets for Plans 002 to 005 do not. All CSS and JS is in files, never inline, so
   the Content-Security-Policy in `site/_headers` can forbid inline code.
   The one exception is `demo.html`, which must be a single self-contained file
   (constitution rule), so the CSP applies only to the rest of the site. The
   `_headers` rules for `/demo.html` and `/demo` (Pages' clean URL) relax it.

## Key Technologies

- **Frontend**: hand-written HTML, CSS and vanilla JS. No framework, no bundler.
- **Backend**: none.
- **Infrastructure**: Cloudflare Pages (hosting, TLS, custom domain), GitHub Actions (CI and deploy).

## Repository Structure

- `site/`: hand-written website pages, shared CSS, logo, `_headers` (security headers).
- `plans/`: build plans. A published plan has `guide.html` (visual guide) and `README.md` (plain-text spec). A plan that is not ready to build has `measure.html` instead: a sheet to fill in, not a guide. Licensed CC BY-NC 4.0.
- `scripts/`: build and test scripts, plus `serve-dist.mjs` (local server the browser tests use).
- `tests/browser/`: Playwright tests: Plan 001 stepper, the plan sheets, the previews and printable sheets, 375px layout, axe accessibility.
- `docs/`: research, product notes and constitution docs.
- `constitution/`: Eric's Engineering Constitution (submodule).
- `dist/`: build output. Not committed.

## Layer Boundaries

<!--
Declare this project's layers to turn on Dependency Rule enforcement
(`constitution/scripts/check_architecture.sh`). Until the table below is
uncommented and filled in, layer enforcement is skipped and only advisory
structural signals are reported.

List layers inner-first. "May Depend On" names the layers each one may import;
use an em dash for none. A layer may always import itself, and imports that do
not resolve to a declared layer (third-party and standard-library packages) are
ignored.

The graph must be acyclic: if two layers may each depend on the other,
dependencies cannot point inward and the checker reports a CYCLE. Names in
"May Depend On" must match a declared Layer exactly -- a typo permits nothing
and silently makes that layer stricter than intended, so it is reported too.

Delete the layers that do not apply and rename the paths to match this project.

| Layer          | Path               | May Depend On       |
| -------------- | ------------------ | ------------------- |
| domain         | src/domain         | --                  |
| application    | src/application    | domain              |
| infrastructure | src/infrastructure | domain, application |
-->

<!-- Once this table is real, tighten the constitution-architecture workflow to `--strict`. -->
