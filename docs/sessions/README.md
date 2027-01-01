# Session Log

One summary per working session: what was asked, the context the conversation
established, the decisions and their reasoning, what was learned, and what
shipped. Commits and the changelog record *what changed*; this log records
*why*, so a later agent or person can find it instead of rediscovering it.

**Before starting work**, read the newest rows below, then search the log for
the task's topic and read the summaries that match:

```bash
bash constitution/scripts/find_sessions.sh <keyword> [<keyword>...]
```

The scripts are bash and the commands are the same on every platform: Linux
and macOS run them as written; on Windows, run them from Git Bash or WSL.

**Before completing non-trivial work**, copy `TEMPLATE.md` to `YYYY-MM-DD-<slug>.md`, fill
it in, and rebuild the table below with
`bash constitution/scripts/build_session_index.sh .` (it is generated from the entries; do not
edit rows by hand). Summaries are append-only:
correct a mistake with a dated note, and record a change of direction in a
new summary that links the old one. A summary is not a transcript and never
carries secrets, credentials, personal data, or customer data.

`bash constitution/scripts/check_session_summaries.sh .` checks the format and
that every summary is listed here.

## Index

Newest first.

| Date | Session | Topics |
| --- | --- | --- |
| 2027-01-01 | [Food notes](2027-01-01-food-notes.md) | food notes, adopters, FR-029, site/adopters/food, feeding plan, veterinary advice |
| 2026-12-29 | [Field visit notes](2026-12-29-field-visit-notes.md) | field visit notes, software, FR-034, site/software/field-visit, case record, dispatch procedure, animal control |
| 2026-12-25 | [Grooming notes](2026-12-25-grooming-notes.md) | grooming notes, adopters, FR-030, site/adopters/grooming, grooming guide, veterinary advice |
| 2026-12-13 | [Combine the open feature pull requests](2026-12-13-combine-open-pull-requests.md) | integration, merge conflicts, pull requests 23 29 32 33 34 37 38 42 43 44, FR-012, FR-024, FR-020, shared files, page list |
| 2026-12-13 | [Insurance notes](2026-12-13-insurance-notes.md) | insurance notes, adopters, FR-023, site/adopters/insurance, pet insurance, referral |
| 2026-12-12 | [Training notes](2026-12-12-training-notes.md) | training notes, adopters, FR-022, site/adopters/training, training program, session length |
| 2026-12-11 | [Adoption paperwork sheet](2026-12-11-adoption-paperwork.md) | adoption paperwork, adopters, FR-021, site/adopters/paperwork, contract, fee |
| 2026-12-09 | [Donor update sheet](2026-12-09-donor-update-sheet.md) | fundraising, donor update, photos, stats, FR-019, shelters |
| 2026-12-08 | [Plan 005 feeding station sheet](2026-12-08-feeding-stand-station-sheet.md) | feeding stand, plan 005, station sheet, FR-018, measure.html, plans/005-feeding-stand |
| 2026-12-01 | [Play yard run sheet](2026-12-01-play-yard-run-sheet.md) | Plan 004, Play Yard Platform, run sheet, plans/004-play-yard, FR-017, measure.html |
| 2026-11-24 | [Cat tower fit sheet](2026-11-24-cat-tower-fit-sheet.md) | Plan 003, Modular Cat Tower, fit sheet, plans/003-cat-tower, FR-016, measure.html |
| 2026-11-20 | [Kitty Cot measuring sheet](2026-11-20-kitty-cot-measure-sheet.md) | kitty cot, plan 002, measuring sheet, FR-015, measure.html, cut list |
| 2026-11-17 | [First weeks home checklist](2026-11-17-adopter-checklist.md) | adopters, first weeks home, FR-024 (FR-012 on its own branch; renumbered when the open pull requests were combined, because pull request 23 also used FR-012), checklist, site/adopters, preview.js, new pet parent |
