# Requirements Traceability Matrix

This matrix links each requirement to its acceptance criteria, the tests that verify it, and its current verification status. It provides a single, auditable view from product intent to evidence of completion.

It is a living document. Update it in the same change that adds, modifies, or verifies a requirement.

Related documents:

- `docs/PRODUCT_REQUIREMENTS.md` — the source of requirement definitions and IDs.
- `docs/TEST_PLAN.md` — coverage targets, continuous evaluation, and the gap log.

## Conventions

- **Requirement ID**: matches the ID in `docs/PRODUCT_REQUIREMENTS.md` (for example, `FR-001`, `NFR-001`).
- **Level**: `MUST`, `SHOULD`, `COULD`, or `WON'T`.
- **Acceptance criteria**: the verifiable conditions for the requirement (may be referenced as `FR-001-AC-1`).
- **Verifying tests**: the test names, files, or IDs that exercise the requirement.
- **Status**: `Not Started`, `In Progress`, `Verified`, or `Deferred`.

A requirement with no verifying test is a coverage gap. Record it in `docs/TEST_PLAN.md` (gap log) and in `TODO.md` under Testing.

## Functional Requirements

| Requirement ID | Level | Description | Acceptance Criteria | Verifying Tests | Status |
| --- | --- | --- | --- | --- | --- |
| FR-001 | MUST | Home page explains furniture plans and software | FR-001-AC-1 | `scripts/test-site.sh` smoke checks (FR-001) | Verified |
| FR-002 | MUST | Plans index links every plan | FR-002-AC-1 | `scripts/test-site.sh` smoke checks (FR-002) | Verified |
| FR-003 | MUST | Guides served from their source file | FR-003-AC-1 | `scripts/test-site.sh` smoke checks (FR-003) | Verified |
| FR-004 | MUST | Every page links home | FR-004-AC-1 | `scripts/test-site.sh` smoke checks (FR-004) | Verified |
| FR-005 | MUST | "For shelters" page with pricing, funding, steps, contact | FR-005-AC-1, FR-005-AC-2 | `scripts/test-site.sh` smoke checks (FR-005); `tests/browser` (axe + 375px for `/shelters/`) | Verified |
| FR-006 | MUST | Guide stepper works in a browser | FR-006-AC-1 | `tests/browser/smoke.spec.mjs` ("Plan 001 stepper walks through every step") | Verified |
| FR-007 | MUST | Self-contained demo page | FR-007-AC-1, FR-007-AC-2 | `scripts/test-site.sh` smoke checks (FR-007); html-validate; `tests/browser` (axe + 375px for `/demo.html`) | Verified |
| FR-008 | MUST | Fictional dispatch to intake walkthrough | FR-008-AC-1, FR-008-AC-2, FR-008-AC-3 | `tests/browser/dispatch-preview.spec.mjs` | Verified |
| FR-009 | MUST | Intake delay and retry | FR-009-AC-1, FR-009-AC-2 | `tests/browser/dispatch-preview.spec.mjs` | Verified |
| FR-010 | MUST | Shelter fundraising starter | FR-010-AC-1 | `tests/browser/shelter-resources.spec.mjs` | Verified |
| FR-011 | MUST | Printable Plan 001 shopping list | FR-011-AC-1 | `tests/browser/shelter-resources.spec.mjs` | Verified |
| FR-012 | MUST | Separate shelter receipt confirmation | FR-012-AC-1, FR-012-AC-2 | `tests/browser/dispatch-preview.spec.mjs` | Verified |
| FR-013 | MUST | Local fundraising estimator | FR-013-AC-1, FR-013-AC-2 | `tests/browser/shelter-resources.spec.mjs` | Verified |
| FR-014 | MUST | Volunteer shopping checklist | FR-014-AC-1, FR-014-AC-2 | `tests/browser/shelter-resources.spec.mjs` | Verified |
| FR-015 | MUST | Kitty Cot measuring sheet, no cut list | FR-015-AC-1, FR-015-AC-2, FR-015-AC-3 | `scripts/test-site.sh` smoke checks (FR-015); `tests/browser/kitty-cot.spec.mjs`; `tests/browser` (axe + 375px for `/plans/002-kitty-cot/`) | Verified |
| FR-016 | MUST | Cat tower room fit sheet, with no cut list | FR-016-AC-1, FR-016-AC-2, FR-016-AC-3 | `scripts/test-site.sh` smoke checks (FR-016); `tests/browser/cat-tower.spec.mjs` | Verified |
| FR-017 | MUST | Play yard run sheet, with no cut list | FR-017-AC-1, FR-017-AC-2, FR-017-AC-3 | `scripts/test-site.sh` smoke checks (FR-017); `tests/browser/play-yard.spec.mjs` | Verified |
| FR-018 | MUST | Feeding spot station sheet, no cut list | FR-018-AC-1, FR-018-AC-2, FR-018-AC-3 | `scripts/test-site.sh` smoke checks (FR-018); `tests/browser/feeding-stand.spec.mjs` | Verified |
| FR-019 | MUST | Printable donor update sheet for photos and stats | FR-019-AC-1, FR-019-AC-2, FR-019-AC-3, FR-019-AC-4 | `scripts/test-site.sh` smoke checks (FR-019); `tests/browser/donor-update.spec.mjs`; `tests/browser` (axe + 375px for `/shelters/donor-update/`) | Verified |
| FR-021 | MUST | Printable adoption paperwork sheet, not a contract | FR-021-AC-1, FR-021-AC-2, FR-021-AC-3 | `scripts/test-site.sh` smoke checks (FR-021); `tests/browser/paperwork.spec.mjs`; `tests/browser` (axe + 375px for `/adopters/paperwork/`) | Verified |
| FR-022 | MUST | Printable training notes, not a training program | FR-022-AC-1, FR-022-AC-2, FR-022-AC-3 | `scripts/test-site.sh` smoke checks (FR-022); `tests/browser/training.spec.mjs`; `tests/browser` (axe + 375px for `/adopters/training/`) | Verified |
| FR-023 | MUST | Printable insurance notes, not a policy or a referral | FR-023-AC-1, FR-023-AC-2, FR-023-AC-3 | `scripts/test-site.sh` smoke checks (FR-023); `tests/browser/insurance.spec.mjs`; `tests/browser` (axe + 375px for `/adopters/insurance/`) | Verified |
| FR-024 | MUST | Fictional first-weeks checklist for adopters | FR-024-AC-1, FR-024-AC-2, FR-024-AC-3 | `tests/browser/adopter-preview.spec.mjs`; `scripts/test-site.sh` smoke checks (FR-024) | Verified |
| FR-029 | MUST | Printable food notes, not a feeding plan | FR-029-AC-1, FR-029-AC-2, FR-029-AC-3 | `scripts/test-site.sh` smoke checks (FR-029); `tests/browser/food.spec.mjs`; `tests/browser` (axe + 375px for `/adopters/food/`) | Verified |
| FR-030 | MUST | Printable grooming notes, not a grooming guide | FR-030-AC-1, FR-030-AC-2, FR-030-AC-3 | `scripts/test-site.sh` smoke checks (FR-030); `tests/browser/grooming.spec.mjs`; `tests/browser` (axe + 375px for `/adopters/grooming/`) | Verified |
| FR-034 | MUST | Printable field visit notes, not a case record | FR-034-AC-1, FR-034-AC-2, FR-034-AC-3 | `scripts/test-site.sh` smoke checks (FR-034); `tests/browser/field-visit.spec.mjs`; `tests/browser` (axe + 375px for `/software/field-visit/`) | Verified |

## Non-Functional Requirements

| Requirement ID | Level | Description | Acceptance Criteria | Verifying Tests | Status |
| --- | --- | --- | --- | --- | --- |
| NFR-001 | MUST | Security headers, no secrets, strict CSP | NFR-001-AC-1, NFR-001-AC-2, NFR-001-AC-3 | `scripts/test-site.sh` smoke checks (NFR-001, including the no-inline check); `constitution-secrets.yml` | Verified |
| NFR-002 | MUST | Valid HTML, no broken internal links | NFR-002-AC-1, NFR-002-AC-2 | `scripts/test-site.sh` (html-validate, `check_links.py`); `scripts/test_check_links.sh` | Verified |
| NFR-003 | SHOULD | External links work | NFR-003-AC-1 | `.github/workflows/site.yml` lychee step | Verified |
| NFR-004 | MUST | Deploy only after checks pass | NFR-004-AC-1 | `.github/workflows/site.yml` (`deploy` needs `check`) | Verified |
| NFR-005 | MUST | Every page is accessible | NFR-005-AC-1, NFR-005-AC-2 | `tests/browser/a11y.spec.mjs` (axe per page, keyboard stepper) | Verified |
| NFR-006 | MUST | Every page works on a phone | NFR-006-AC-1 | `tests/browser/smoke.spec.mjs` ("fits a 375px screen" per page) | Verified |

## Coverage Summary

| Metric | Count |
| --- | --- |
| Total requirements | 31 |
| Verified | 31 |
| In progress | 0 |
| Not started | 0 |
| Requirements without a verifying test (gaps) | 0 |
