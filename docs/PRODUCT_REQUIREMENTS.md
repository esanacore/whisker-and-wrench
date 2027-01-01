# Product Requirements

This document translates product intent into concrete implementation requirements.

Use this file for product-facing applications, prototypes, internal tools, or user-facing systems where engineering needs a clear contract beyond the README.

Each requirement carries a stable ID and explicit acceptance criteria. The mapping from requirement to verifying test is tracked in `docs/REQUIREMENTS_TRACEABILITY.md`.

## Requirement Levels

- `MUST`: Required for the current release or MVP.
- `SHOULD`: Important, but can be deferred if needed.
- `COULD`: Useful future enhancement.
- `WON'T`: Explicitly out of scope for the current release or MVP.

## Requirement Identifiers

- Functional requirements use the prefix `FR-` (for example, `FR-001`).
- Non-functional requirements use the prefix `NFR-` (for example, `NFR-001`).
- Acceptance criteria may carry sub-identifiers (for example, `FR-001-AC-1`).
- IDs are stable and never reused for a different requirement, even after one is removed or superseded.

## Product Summary

The Whisker & Wrench website (whiskerandwrench.com) tells shelter staff, volunteers and animal control officers what Whisker & Wrench is and gives them free build plans. Current release goal: a live static site with a home page, a plans index and Plan 001. The site includes two fictional software previews: dispatch to intake, and a first-weeks checklist for a new pet parent. Operational software is outside this release (see `docs/product/app-vision.md`).
The Whisker & Wrench website (whiskerandwrench.com) tells shelter staff, volunteers and animal control officers what Whisker & Wrench is and gives them free build plans. Current release goal: a live static site with a home page, a plans index, Plan 001, and a Plan 002 measuring sheet. The site includes a fictional dispatch to intake software preview. Operational software is outside this release (see `docs/product/app-vision.md`).
The Whisker & Wrench website (whiskerandwrench.com) tells shelter staff, volunteers and animal control officers what Whisker & Wrench is and gives them free build plans. Current release goal: a live static site with a home page, a plans index, Plan 001, and a Plan 003 fit sheet. The site includes a fictional dispatch to intake software preview. Operational software is outside this release (see `docs/product/app-vision.md`).
The Whisker & Wrench website (whiskerandwrench.com) tells shelter staff, volunteers and animal control officers what Whisker & Wrench is and gives them free build plans. Current release goal: a live static site with a home page, a plans index and Plan 001. The site includes a fictional dispatch to intake software preview and a printable adoption paperwork sheet. Operational software is outside this release (see `docs/product/app-vision.md`).

## Functional Requirements

### Website

**FR-001** `MUST` The home page explains what Whisker & Wrench is: furniture plans and software for shelters and animal control.

- Level: `MUST`
- Acceptance criteria:
  - `FR-001-AC-1`: `/` describes both the furniture plans and the software, with a `#software` section the nav links to.

**FR-002** `MUST` The plans index lists every published plan and links to its guide.

- Level: `MUST`
- Acceptance criteria:
  - `FR-002-AC-1`: `/plans/` links to `/plans/<plan>/` for every `plans/<plan>/guide.html` in the repo.

**FR-003** `MUST` Each plan's guide is served at `/plans/<plan>/` straight from its source file.

- Level: `MUST`
- Acceptance criteria:
  - `FR-003-AC-1`: `dist/plans/<plan>/index.html` is byte-identical to `plans/<plan>/guide.html`.

**FR-004** `MUST` Every page links back to the home page.

- Level: `MUST`
- Acceptance criteria:
  - `FR-004-AC-1`: Every built page contains a link to `/`.

**FR-006** `MUST` Each plan guide's step-by-step viewer works in a browser.

- Level: `MUST`
- Acceptance criteria:
  - `FR-006-AC-1`: On `/plans/001-shelter-cot/`, clicking Next walks through every step in order, each showing its title and a drawing; Back goes to the previous step; the last step's button reads "Start over" and returns to step 1; no console errors.

**FR-005** `MUST` A "For shelters" page explains how to work with Whisker & Wrench: what we help with, pricing, how to fund it, the steps, and how to get in touch.

- Level: `MUST`
- Acceptance criteria:
  - `FR-005-AC-1`: `/shelters/` has Pricing, How to pay for it, How it works, and a `#contact` section.
  - `FR-005-AC-2`: the home page, plans index and 404 page link to `/shelters/`.

**FR-007** `MUST` A self-contained demo page (`demo.html`, served at `/demo.html`) shows what Whisker & Wrench makes without a server or network, and says what is simulated.

- Level: `MUST`
- Acceptance criteria:
  - `FR-007-AC-1`: `dist/demo.html` is built from `demo.html`, is valid HTML, passes axe and the 375px check, and has no external script, style or font.
  - `FR-007-AC-2`: The page labels its stepper as a simulation and links to the real guide.

**FR-008** `MUST` Staff can rehearse the handoff of a fictional animal control call to shelter intake.

- `FR-008-AC-1`: The home page links to `/software/`. The sample starts at Reported and advances through Assigned, Dog secured, Awaiting receipt and Handed off. The first action works from the keyboard.
- `FR-008-AC-2`: The completed case reveals an intake summary with the case reference, animal, location, field outcome and intake follow-up.
- `FR-008-AC-3`: Restarting or refreshing restores the initial case and hides the handoff. The walkthrough uses no browser storage.

**FR-009** `MUST` Staff can rehearse a delay in shelter intake.

- `FR-009-AC-1`: Once the dog is secured, staff can select Shelter intake unavailable and see that the field officer retains custody. The completed handoff is hidden.
- `FR-009-AC-2`: Retry returns to intake confirmation. The case can be delayed again or handed off explicitly. Restart clears both summaries.

**FR-010** `MUST` Shelters can find a fundraising starter for raised beds.

- `FR-010-AC-1`: The funding section links to a starter with a budget prompt, a sample appeal and a link to the Plan 001 shopping list.

**FR-011** `MUST` Volunteers can print the existing Plan 001 shopping list.

- `FR-011-AC-1`: The print button opens browser printing. The print layout retains the plan title, draft notice and shopping list, and omits build controls and unrelated sections.

**FR-012** `MUST` Field readiness and shelter receipt are separate actions in the fictional walkthrough.

- `FR-012-AC-1`: Marking the animal ready shows Awaiting receipt and retains field custody. Only Confirm shelter receipt completes the handoff and shows the receipt in the summary.
- `FR-012-AC-2`: Cannot confirm receipt returns the case to delay and moves keyboard focus to Retry shelter intake. After retry the case must be marked ready again.

**FR-013** `MUST` The shelter fundraising starter can estimate the remaining amount in whole US dollars.

- `FR-013-AC-1`: For each required amount from 0 to 1,000,000, calculate costs plus fees minus confirmed pledges, with a zero floor. Invalid inputs produce no estimate. Editing invalidates the previous estimate.
- `FR-013-AC-2`: Calculation makes no network request. Refresh clears the estimate and user-entered amounts.

**FR-014** `MUST` Volunteers can track supplies while shopping.

- `FR-014-AC-1`: Each supply line can be checked from the keyboard and its quantity is announced with the item. The count updates and Clear checks or refresh resets all checks.
- `FR-014-AC-2`: Checklist keyboard actions do not move the build step. Printed output retains the list and hides interactive checklist controls.

**FR-015** `MUST` A volunteer can record the kennel measurements a Kitty Cot has to fit, without a cut list.

- `FR-015-AC-1`: `/plans/` links to `/plans/002-kitty-cot/`. The page says it is not a build guide and that it has no cut list.
- `FR-015-AC-2`: Next walks through every measurement in order. Each one shows its name and a drawing. Back returns to the previous measurement. The last measurement's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-015-AC-3`: Print keeps the title, the not-a-build notice, and every blank line, and hides the walkthrough controls. The page gives no pipe length. Refresh starts over. The sheet uses no browser storage.

**FR-016** `MUST` A volunteer can record the room a modular cat tower has to fit, without a cut list, a shelf size, or a weight rating.

- `FR-016-AC-1`: `/plans/` links to `/plans/003-cat-tower/`. The page says it is not a build guide and that it has no cut list, no shelf size, and no weight rating.
- `FR-016-AC-2`: Next walks through every check in order. Each one shows its name and a drawing. Back returns to the previous check. The last check's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-016-AC-3`: Print keeps the title, the not-a-build notice, and every blank line, and hides the walkthrough controls. The page gives no pipe length, shelf size, or weight. Refresh starts over. The sheet uses no browser storage.

**FR-017** `MUST` A volunteer can record the outdoor run a play yard platform has to fit, without a cut list, a platform height, or a weight rating.

- `FR-017-AC-1`: `/plans/` links to `/plans/004-play-yard/`. The page says it is not a build guide and that it has no cut list, no platform height, and no weight rating.
- `FR-017-AC-2`: Next walks through every check in order. Each one shows its name and a drawing. Back returns to the previous check. The last check's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-017-AC-3`: Print keeps the title, the not-a-build notice, and every blank line, and hides the walkthrough controls. The page gives no pipe length, platform height, or weight. Refresh starts over. The sheet uses no browser storage.

**FR-018** `MUST` A volunteer can record the feeding spot a raised stand has to fit, without a cut list, a stand height, or a weight rating.

- `FR-018-AC-1`: `/plans/` links to `/plans/005-feeding-stand/`. The page says it is not a build guide and that it has no cut list, no stand height, and no weight rating.
- `FR-018-AC-2`: Next walks through every check in order. Each one shows its name and a drawing. Back returns to the previous check. The last check's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-018-AC-3`: Print keeps the title, the not-a-build notice, and every blank line, and hides the walkthrough controls. The page gives no pipe length, stand height, or weight. Refresh starts over. The sheet uses no browser storage.

**FR-019** `MUST` Shelters can print a donor update sheet for photos and stats.

- `FR-019-AC-1`: The fundraising starter links to `/shelters/donor-update/`.
- `FR-019-AC-2`: The sheet walks six checks: which update, the money, what is built, photos to take, the caption, and keeping the paper. Next, Back, and Start over work from the keyboard. Refresh returns to the first check. The page does not use browser storage.
- `FR-019-AC-3`: The sheet shows no sample dollar amount and no sample animal count. Photo guidance says not to include a person's face, a collar tag, microchip paperwork, or a case file.
- `FR-019-AC-4`: Print shows the title, every check, and the write-in lines, and hides the stepper controls and the site header.


**FR-021** `MUST` A shelter can print a paperwork sheet for an adoption and fill it from the agreement it already uses.

- `FR-021-AC-1`: The home page and `/software/` link to `/adopters/paperwork/`. The page says it is not an adoption contract, and it gives no sample fee, no deadline, and no list of papers a town requires.
- `FR-021-AC-2`: Next walks through every check in order. Each one shows its name and a drawing. Back returns to the previous check. The last check's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-021-AC-3`: Print keeps the title, the not-a-contract notice, and every blank line, and hides the walkthrough controls. Refresh starts over. The sheet uses no browser storage.

**FR-022** `MUST` A family can print training notes and fill them from what the shelter already said.

- `FR-022-AC-1`: The home page and `/software/` link to `/adopters/training/`. The page says it is not a training program, and it names no method, sets no session length, and does not require a class.
- `FR-022-AC-2`: Next walks through every note in order. Each one shows its name and a drawing. Back returns to the previous note. The last note's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-022-AC-3`: Print keeps the title, the not-a-program notice, and every blank line, and hides the walkthrough controls. Refresh starts over. The sheet uses no browser storage.

**FR-023** `MUST` A family can print insurance notes and fill them from what the shelter already said.

- `FR-023-AC-1`: The home page and `/software/` link to `/adopters/insurance/`. The page says it is not a policy, not a quote, and not a referral, and that Whisker & Wrench does not sell pet insurance. It names no company and sets no price.
- `FR-023-AC-2`: Next walks through every note in order. Each one shows its name and a drawing. Back returns to the previous note. The last note's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-023-AC-3`: Print keeps the title, the not-a-policy notice, and every blank line, and hides the walkthrough controls. Refresh starts over. The sheet uses no browser storage.

**FR-024** `MUST` A new pet parent can rehearse questions for the first weeks after a fictional adoption.

- `FR-024-AC-1`: The home page links to `/adopters/`. The checklist starts on food and advances through grooming, prevention, vaccine papers and town registration. The first action works from the keyboard.
- `FR-024-AC-2`: The finished checklist lists questions to confirm with the shelter or a veterinarian, and the page states that it is not veterinary or legal advice and does not name products or doses.
- `FR-024-AC-3`: Restarting or refreshing returns to the first topic and hides the question list. The walkthrough uses no browser storage.

**FR-029** `MUST` A family can print food notes and fill them from what the shelter already said.

- `FR-029-AC-1`: The home page, `/adopters/` and `/software/` link to `/adopters/food/`. The page says it is not a feeding plan and not veterinary advice. It names no food, sets no amount, and sets no schedule. It does not tell anyone to change food.
- `FR-029-AC-2`: Next walks through every note in order. Each one shows its name and a drawing. Back returns to the previous note. The last note's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-029-AC-3`: Print keeps the title, the not-a-feeding-plan notice, and every blank line, and hides the walkthrough controls. Refresh starts over. The sheet uses no browser storage.

**FR-030** `MUST` A family can print grooming notes and fill them from what the shelter already said.

- `FR-030-AC-1`: The home page, `/adopters/` and `/software/` link to `/adopters/grooming/`. The page says it is not a grooming guide and not veterinary advice. It names no product and sets no schedule. It does not tell anyone to bathe, brush, or trim.
- `FR-030-AC-2`: Next walks through every note in order. Each one shows its name and a drawing. Back returns to the previous note. The last note's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-030-AC-3`: Print keeps the title, the not-a-grooming-guide notice, and every blank line, and hides the walkthrough controls. Refresh starts over. The sheet uses no browser storage.

**FR-034** `MUST` An officer can print field visit notes and fill them from what they already do.

- `FR-034-AC-1`: The home page, `/software/` and `/shelters/` link to `/software/field-visit/`. The page says it is not a case record and not a dispatch procedure. It sets no required field, no custody rule, and no receiving location.
- `FR-034-AC-2`: Next walks through every note in order. Each one shows its name and a drawing. Back returns to the previous note. The last note's button reads "Start over" and returns to the first. The first action works from the keyboard.
- `FR-034-AC-3`: Print keeps the title, the not-a-case-record notice, and every blank line, and hides the walkthrough controls. Refresh starts over. The sheet uses no browser storage.

FR-020, FR-025, FR-026, FR-027, FR-028, FR-031, FR-032 and FR-033 were used on pull requests that closed without merging. Those IDs stay reserved for the same requirements if the work is redone. They are not defined on this branch.

## Non-Functional Requirements

### Security

**NFR-001** `MUST` The site sends security headers and never commits secrets.

- Level: `MUST`
- Acceptance criteria:
  - `NFR-001-AC-1`: `_headers` sets a Content-Security-Policy and `X-Content-Type-Options: nosniff` for every path.
  - `NFR-001-AC-3`: The site-wide CSP has no `'unsafe-inline'`, and no page except `demo.html` has inline script or style.
  - `NFR-001-AC-2`: The constitution secrets sweep passes on every push.

### Reliability

**NFR-002** `MUST` Every page is valid HTML with no broken internal links or anchors.

- Level: `MUST`
- Acceptance criteria:
  - `NFR-002-AC-1`: html-validate reports no errors for `dist/**/*.html`.
  - `NFR-002-AC-2`: `scripts/check_links.py dist` reports no broken links, and its negative tests prove it catches each kind of break.

**NFR-003** `SHOULD` External links on the site work.

- Level: `SHOULD`
- Acceptance criteria:
  - `NFR-003-AC-1`: lychee reports no dead external links in CI.

### Accessibility and layout

**NFR-005** `MUST` Every page is accessible.

- Level: `MUST`
- Acceptance criteria:
  - `NFR-005-AC-1`: axe reports no WCAG 2.x A/AA or best-practice violations on any built page.
  - `NFR-005-AC-2`: The guide stepper works from the keyboard.

**NFR-006** `MUST` Every page works on a phone.

- Level: `MUST`
- Acceptance criteria:
  - `NFR-006-AC-1`: At 375px wide, no built page scrolls sideways.

### Testability

**NFR-004** `MUST` A deploy only happens after every check passes.

- Level: `MUST`
- Acceptance criteria:
  - `NFR-004-AC-1`: The `deploy` job in `.github/workflows/site.yml` has `needs: check` and only runs on pushes to `main`.

## Explicit Non-Goals

- `WON'T` include accounts, server-submitted forms, analytics cookies, or collected user data in this release.
- `WON'T` use a frontend framework or bundler.

## Acceptance Criteria Summary

Release-level acceptance criteria roll up the per-requirement criteria above. A release is ready when every `MUST` requirement is `Verified` in the traceability matrix.

- [x] All `MUST` requirements have verifying tests and are marked `Verified` in `docs/REQUIREMENTS_TRACEABILITY.md`.
- [x] The site is live at https://whiskerandwrench.com.

## Traceability

Each requirement above is tracked to its verifying tests and status in `docs/REQUIREMENTS_TRACEABILITY.md`. Keep the two documents in sync: when a requirement is added or changed here, update the matrix in the same change.
