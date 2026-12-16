# Drawings

The Whisker & Wrench plate: how a build plan gets from its page in this repository to a shelter floor, drawn in the manner of an antique patent drawing. The standard is in `constitution/DOCUMENTATION.md`, "Drawings". For the precise picture, see `docs/ARCHITECTURE.md`.

![Plate: site pages, prep sheets, a plan guide and a software preview feed the build, pass the checks, are published, and reach a reader who takes away a shopping list, adopter pages, a donor update and a cot](plate.svg)

A decorative plate. It is not a patent or a patent application.

Solid lines are parts that exist. The cot is dashed because Plan 001 is a draft that nobody has built and measured yet. The prep sheets, adopter pages, and donor update are solid because those pages exist. The furniture they ask about is not drawn.

## Key

One row per reference numeral on the plate. Numerals go up in twos so a part can be added later without renumbering.

| No. | Part |
| --- | --- |
| 10 | The website pages: home, build plans index, "For shelters" with its fundraising starter (`site/`) |
| 12 | The Plan 001 guide: a picture-first, step-by-step build guide (`plans/001-shelter-cot/guide.html`) |
| 14 | The software preview: one fictional stray-dog call stepped from dispatch to shelter intake (`site/software/`) |
| 16 | The build, which gathers the pages and guides into `dist/` (`scripts/build-site.sh`) |
| 18 | The gate: HTML validation, link checks, smoke checks and browser tests that every push must pass (`scripts/test-site.sh`, `.github/workflows/site.yml`) |
| 20 | The host: Cloudflare Pages, which serves the checked files as whiskerandwrench.com (`docs/OPERATIONS.md`) |
| 22 | The reader's view of the guide: the stepper, which remembers the current step (`plans/001-shelter-cot/guide.js`) |
| 24 | The printable shopping list for one trip to the hardware store |
| 26 | The PVC shelter cot: a pipe frame, a mesh bed and four capped legs (`plans/001-shelter-cot/README.md`). Planned: draft, not yet build-tested |
| 28 | The prep sheets for plans 002 to 005: Kitty Cot, cat tower, play yard, and feeding stand (`plans/002-kitty-cot/` through `plans/005-feeding-stand/`). The pages exist. None is a build guide, and no cut length is drawn |
| 30 | The adopter pages: first-weeks questions, paperwork, training notes, and insurance notes (`site/adopters/`). A house stands for going home. No fee, method, or price is drawn |
| 32 | The donor update sheet (`site/shelters/donor-update/`). A camera stands for the photos to take. The lines are blank, and no amount is drawn |

Left off the plate: `demo.html`, the 404 page, the research and business notes in `docs/`, and the shelter and adopter apps, which are research only. The medium cot size check is not drawn here. It is proposed on an open pull request and is not on this branch.

## How it is made

`plate.svg` is drawn by hand as SVG: there is no generator in this repository. It loads no external fonts, images, or scripts. When a part the plate shows is added, removed, or renamed, edit the figure and the key in the same change.

```bash
bash constitution/scripts/check_drawings.sh .
```

## Drawing set

None yet. The constitution asks for a dimensioned drawing set once a repository holds CAD for a physical component. This repository holds no CAD: the cot is described by its guide and cut list, and its lengths are calculated, not measured. Add the set here when a plan gets a CAD model.
