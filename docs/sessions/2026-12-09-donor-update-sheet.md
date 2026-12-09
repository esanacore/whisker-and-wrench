# Session: Donor update sheet

- **Date:** 2026-12-09
- **Agent:** Cursor Grok 4.7
- **Branch / PR:** feat/donor-update-sheet, pull request 38
- **Topics:** fundraising, donor update, photos, stats, FR-019, shelters
- **Related:** none

## Request

List the current project features, judge how complete each one is, and strengthen the weakest. Follow the engineering constitution. Open a pull request for a person to approve. Do not treat earlier open pull requests as work to rebuild.

## Context

On main, the live features are the site shell, the Plan 001 cot guide, the shelters page, a short fundraising starter, the dispatch preview, and the demo. Plans 002 through 005, the adopter checklist, and a fundraising estimator plus shelter receipt are already proposed in open pull requests 32, 33, 34, 37, 29, and 23. The fundraising kit is the promise that was still incomplete on main and not covered by those pull requests: the starter has a target prompt and an appeal, and the page also promised photos and stats. There is no built cot to photograph, and inventing dollar amounts or animal counts would be a false update.

## Decisions

- The agent chose the donor update sheet, because it is the thinnest current feature that no open pull request already claims. The dollar calculator in pull request 23 was left alone.
- The sheet prints blank lines and a photo list. It sets no sample amount, no animal count, and no adoption or illness figure. Notes stay on paper. Refresh clears the on-screen step. Nothing is written to browser storage.
- Photo guidance tells the shelter not to include a person's face, a collar tag, microchip paperwork, or a case file, and not to paste a filled sheet into a public issue.
- FR-019 is the new requirement. The numbers FR-012 through FR-018 stay with the open pull requests that already use them.
- No release tag. The change stays under Unreleased.

## Discoveries

- `scripts/test-site.sh` did not require the software page to link home, even though that page already does. The smoke check now includes it, along with the new sheet.
- A link from `demo.html` to the new path on the live domain would 404 until this merges and deploys. The demo describes the sheet and keeps its existing link to the fundraising starter.
- The session log had no earlier summaries. `bash constitution/scripts/find_sessions.sh fundraising donor shelter` found none.

## Outcome

Added `/shelters/donor-update/` and linked it from the fundraising starter and the fundraising kit card. `bash scripts/test-site.sh` passed: 8 pages valid, no broken internal links, 30 browser tests. Secrets and traceability checks were run in the same session. Deliberately left out: sample amounts, a second calculator, cut lists, dispatch persistence, and DNS for the contact address.

## Open Questions

A shelter still has to say whether these lines are the ones they would actually send to donors. That trial uses their own records and should not be pasted into a public issue.

## Next Steps

**Human action required:** steps 1 and 3.

1. [ ] **HUMAN** — Review and merge the donor update pull request after the required checks pass.
   - **Why a human:** Merging publishes the sheet, and that approval belongs to the maintainer.
   - **Done when:** The pull request is merged and the site check on main is green.
2. [ ] **AUTOMATED** — GitHub Actions validates the site and deploys main to Cloudflare Pages.
   - **Watch for:** The Site workflow on the merge commit. A red run means the sheet is not on whiskerandwrench.com yet.
3. [ ] **HUMAN** — Print the donor update sheet and fill it from one shelter's own quote and donation page. _(blocked by step 2)_
   - **Why a human:** Only the shelter knows its real figures, and only a person can say whether the lines match how they update donors.
   - **You need:** The live page at https://whiskerandwrench.com/shelters/donor-update/ after step 2, a written quote or sample budget, and the donation page the shelter already approves.
   - **Procedure:**
     1. Open the donor update sheet from the fundraising starter.
     2. Print it, or use the browser's print command.
     3. Copy the amounts and counts from those records onto the paper. Leave a line blank if you do not have that number.
     4. Take none of the photos yet if an animal, a face, a collar tag, or a case file would be in frame.
   - **Done when:** The shelter says the lines are enough, or names a missing line. Do not paste the filled sheet, donor names, or real amounts into a public issue.
4. [ ] **AGENT** _(suggestion)_ — If the shelter names a missing line, add that line and nothing else. Do not add sample amounts, a calculator, or another plan sheet.
