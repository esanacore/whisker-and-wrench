#!/usr/bin/env bash
# Full test suite for the website. Declared in docs/TEST_PLAN.md and run in CI.
#
# 1. Build dist/ from site/ and plans/.
# 2. Validate every page with html-validate.
# 3. Check every internal link and #anchor resolves.
# 4. Requirement smoke checks.
# 5. Prove the link checker catches a broken link (negative test).
# 6. Browser tests (Playwright): Plan 001 stepper, the printable sheets, 375px layout, axe a11y.
#
# Usage: bash scripts/test-site.sh
# One-time setup: `npm ci` and `npx playwright install chromium`.
set -euo pipefail

root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$root"

# Windows ships "python"; Linux CI ships "python3".
py=$(command -v python3 || command -v python)

echo "== Build"
bash scripts/build-site.sh

echo "== HTML validation"
npx --no-install html-validate "dist/**/*.html"
echo "HTML valid."

echo "== Internal links"
"$py" scripts/check_links.py dist

echo "== Smoke checks (requirement IDs from docs/PRODUCT_REQUIREMENTS.md)"
smoke_fail=0
# must_contain <file> <text> <requirement id>
must_contain() {
  if grep -qF -- "$2" "$1"; then
    echo "PASS  $3: $1 has '$2'"
  else
    echo "FAIL  $3: $1 is missing '$2'"
    smoke_fail=1
  fi
}

must_contain dist/index.html "Furniture plans" FR-001
must_contain dist/index.html 'id="software"' FR-001
for guide in plans/*/guide.html; do
  plan=$(basename "$(dirname "$guide")")
  must_contain dist/plans/index.html "href=\"/plans/$plan/\"" FR-002
  if cmp -s "$guide" "dist/plans/$plan/index.html"; then
    echo "PASS  FR-003: /plans/$plan/ matches $guide"
  else
    echo "FAIL  FR-003: /plans/$plan/ differs from $guide"
    smoke_fail=1
  fi
done
for page in dist/index.html dist/plans/index.html dist/shelters/index.html dist/shelters/donor-update/index.html dist/software/index.html dist/software/field-visit/index.html dist/adopters/index.html dist/adopters/paperwork/index.html dist/adopters/training/index.html dist/adopters/insurance/index.html dist/adopters/food/index.html dist/adopters/grooming/index.html dist/404.html dist/plans/*/index.html; do
  must_contain "$page" 'href="/"' FR-004
done
must_contain dist/index.html 'href="/adopters/"' FR-024
must_contain dist/adopters/index.html "not veterinary or legal advice" FR-024
for heading in "Pricing" "How to pay for it" "How it works" 'id="contact"'; do
  must_contain dist/shelters/index.html "$heading" FR-005
done
for page in dist/index.html dist/plans/index.html dist/404.html; do
  must_contain "$page" 'href="/shelters/"' FR-005
done
must_contain dist/_headers "Content-Security-Policy" NFR-001
must_contain dist/_headers "X-Content-Type-Options: nosniff" NFR-001
# The site-wide CSP (the first one in _headers, under /*) must forbid inline
# code, and no page may need it. demo.html has its own relaxed rule because
# it must be a single self-contained file.
if grep -m1 "Content-Security-Policy:" dist/_headers | grep -q "unsafe-inline"; then
  echo "FAIL  NFR-001: the site-wide CSP in _headers still allows 'unsafe-inline'"; smoke_fail=1
elif grep -rlE '<script>|<style>|<style |[[:space:]]style="' dist --include=*.html | grep -v '^dist/demo.html$' | grep .; then
  echo "FAIL  NFR-001: pages above have inline script or style, which the CSP blocks"; smoke_fail=1
else
  echo "PASS  NFR-001: no 'unsafe-inline' and no inline script/style on site pages"
fi
must_contain dist/shelters/index.html 'href="/shelters/donor-update/"' FR-019
must_contain dist/shelters/donor-update/index.html "no sample dollar amounts" FR-019
must_contain dist/shelters/donor-update/sheet.js "Nothing is saved" FR-019
must_contain dist/index.html 'href="/adopters/paperwork/"' FR-021
must_contain dist/software/index.html 'href="/adopters/paperwork/"' FR-021
must_contain dist/adopters/paperwork/index.html "not an adoption contract" FR-021
must_contain dist/adopters/paperwork/sheet.js "Nothing is saved" FR-021
must_contain dist/index.html 'href="/adopters/training/"' FR-022
must_contain dist/software/index.html 'href="/adopters/training/"' FR-022
must_contain dist/adopters/training/index.html "not a training program" FR-022
must_contain dist/adopters/training/sheet.js "Nothing is saved" FR-022
must_contain dist/index.html 'href="/adopters/insurance/"' FR-023
must_contain dist/software/index.html 'href="/adopters/insurance/"' FR-023
must_contain dist/adopters/insurance/index.html "does not sell pet insurance" FR-023
must_contain dist/adopters/insurance/sheet.js "Nothing is saved" FR-023
must_contain dist/index.html 'href="/adopters/food/"' FR-029
must_contain dist/adopters/index.html 'href="/adopters/food/"' FR-029
must_contain dist/software/index.html 'href="/adopters/food/"' FR-029
must_contain dist/adopters/food/index.html "not a feeding plan" FR-029
must_contain dist/adopters/food/index.html "names no food" FR-029
must_contain dist/adopters/food/sheet.js "Nothing is saved" FR-029
if grep -qE "localStorage|sessionStorage" site/adopters/food/sheet.js; then
  echo "FAIL  FR-029: the food notes store data in the browser"
  smoke_fail=1
else
  echo "PASS  FR-029: the food notes do not use browser storage"
fi
must_contain dist/index.html 'href="/adopters/grooming/"' FR-030
must_contain dist/adopters/index.html 'href="/adopters/grooming/"' FR-030
must_contain dist/software/index.html 'href="/adopters/grooming/"' FR-030
must_contain dist/adopters/grooming/index.html "not a grooming guide" FR-030
must_contain dist/adopters/grooming/index.html "names no product" FR-030
must_contain dist/adopters/grooming/sheet.js "Nothing is saved" FR-030
if grep -qE "localStorage|sessionStorage" site/adopters/grooming/sheet.js; then
  echo "FAIL  FR-030: the grooming notes store data in the browser"
  smoke_fail=1
else
  echo "PASS  FR-030: the grooming notes do not use browser storage"
fi
must_contain dist/index.html 'href="/software/field-visit/"' FR-034
must_contain dist/software/index.html 'href="/software/field-visit/"' FR-034
must_contain dist/shelters/index.html 'href="/software/field-visit/"' FR-034
must_contain dist/software/field-visit/index.html "not a case record" FR-034
must_contain dist/software/field-visit/index.html "sets no required field" FR-034
must_contain dist/software/field-visit/sheet.js "Nothing is saved" FR-034
if grep -qE "localStorage|sessionStorage" site/software/field-visit/sheet.js; then
  echo "FAIL  FR-034: the field visit notes store data in the browser"
  smoke_fail=1
else
  echo "PASS  FR-034: the field visit notes do not use browser storage"
fi
must_contain dist/demo.html "simplified drawings" FR-007
# Pages serves demo.html at the clean URL /demo too; both need the relaxed CSP.
if grep -qx "/demo" dist/_headers; then
  echo "PASS  FR-007: _headers has a /demo rule"
else
  echo "FAIL  FR-007: _headers has no /demo rule (Pages serves demo.html at /demo)"; smoke_fail=1
fi
must_contain dist/demo.html 'href="https://whiskerandwrench.com/plans/001-shelter-cot/"' FR-007
must_contain dist/plans/index.html 'href="/plans/002-kitty-cot/"' FR-015
must_contain dist/plans/002-kitty-cot/index.html "Not a build guide" FR-015
must_contain dist/plans/002-kitty-cot/index.html "no cut list" FR-015
if cmp -s plans/002-kitty-cot/measure.html dist/plans/002-kitty-cot/index.html; then
  echo "PASS  FR-015: /plans/002-kitty-cot/ matches measure.html"
else
  echo "FAIL  FR-015: /plans/002-kitty-cot/ differs from measure.html"
  smoke_fail=1
fi
if grep -qE "localStorage|sessionStorage" plans/002-kitty-cot/measure.js; then
  echo "FAIL  FR-015: the measuring sheet stores data in the browser"
  smoke_fail=1
else
  echo "PASS  FR-015: the measuring sheet does not use browser storage"
fi
must_contain dist/plans/index.html 'href="/plans/003-cat-tower/"' FR-016
must_contain dist/plans/003-cat-tower/index.html "Not a build guide" FR-016
must_contain dist/plans/003-cat-tower/index.html "no cut list" FR-016
must_contain dist/plans/003-cat-tower/index.html "no shelf size" FR-016
must_contain dist/plans/003-cat-tower/index.html "no weight rating" FR-016
if cmp -s plans/003-cat-tower/measure.html dist/plans/003-cat-tower/index.html; then
  echo "PASS  FR-016: /plans/003-cat-tower/ matches measure.html"
else
  echo "FAIL  FR-016: /plans/003-cat-tower/ differs from measure.html"
  smoke_fail=1
fi
if grep -qE "localStorage|sessionStorage" plans/003-cat-tower/measure.js; then
  echo "FAIL  FR-016: the fit sheet stores data in the browser"
  smoke_fail=1
else
  echo "PASS  FR-016: the fit sheet does not use browser storage"
fi
must_contain dist/plans/index.html 'href="/plans/004-play-yard/"' FR-017
must_contain dist/plans/004-play-yard/index.html "Not a build guide" FR-017
must_contain dist/plans/004-play-yard/index.html "no cut list" FR-017
must_contain dist/plans/004-play-yard/index.html "no platform height" FR-017
must_contain dist/plans/004-play-yard/index.html "no weight rating" FR-017
if cmp -s plans/004-play-yard/measure.html dist/plans/004-play-yard/index.html; then
  echo "PASS  FR-017: /plans/004-play-yard/ matches measure.html"
else
  echo "FAIL  FR-017: /plans/004-play-yard/ differs from measure.html"
  smoke_fail=1
fi
if grep -qE "localStorage|sessionStorage" plans/004-play-yard/measure.js; then
  echo "FAIL  FR-017: the run sheet stores data in the browser"
  smoke_fail=1
else
  echo "PASS  FR-017: the run sheet does not use browser storage"
fi
must_contain dist/plans/index.html 'href="/plans/005-feeding-stand/"' FR-018
must_contain dist/plans/005-feeding-stand/index.html "Not a build guide" FR-018
must_contain dist/plans/005-feeding-stand/index.html "no cut list" FR-018
must_contain dist/plans/005-feeding-stand/index.html "no stand height" FR-018
must_contain dist/plans/005-feeding-stand/index.html "no weight rating" FR-018
if cmp -s plans/005-feeding-stand/measure.html dist/plans/005-feeding-stand/index.html; then
  echo "PASS  FR-018: /plans/005-feeding-stand/ matches measure.html"
else
  echo "FAIL  FR-018: /plans/005-feeding-stand/ differs from measure.html"
  smoke_fail=1
fi
if grep -qE "localStorage|sessionStorage" plans/005-feeding-stand/measure.js; then
  echo "FAIL  FR-018: the station sheet stores data in the browser"
  smoke_fail=1
else
  echo "PASS  FR-018: the station sheet does not use browser storage"
fi
if grep -qE 'src="https?://|href="https?://[^"]*\.(css|js)"|fonts\.googleapis' dist/demo.html; then
  echo "FAIL  FR-007: demo.html loads something from the network"; smoke_fail=1
else
  echo "PASS  FR-007: demo.html is self-contained"
fi
if [ "$smoke_fail" -ne 0 ]; then
  echo "Smoke checks failed."
  exit 1
fi

echo "== Link checker catches broken links"
bash scripts/test_check_links.sh

echo "== Browser tests (stepper, mobile layout, accessibility)"
npx --no-install playwright test

echo "All site tests passed."
