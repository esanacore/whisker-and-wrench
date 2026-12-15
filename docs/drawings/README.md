# Drawings

The Whisker & Wrench plate: how a build plan gets from its page in this repository to a shelter floor, drawn in the manner of an antique patent drawing. The standard is in `constitution/DOCUMENTATION.md`, "Drawings". For the precise picture, see `docs/ARCHITECTURE.md`.

![Plate: site pages, a plan guide and a software preview feed the build, pass the checks, are published, and reach a reader who takes away a shopping list and a cot](plate.svg)

A decorative plate. It is not a patent or a patent application.

Solid lines are parts that exist. The cot is dashed because Plan 001 is a draft that nobody has built and measured yet.

## Key

One row per reference numeral on the plate. Numerals go up in twos so a part can be added later without renumbering.

| No. | Part |
| --- | --- |
| 10 | The website pages: home, build plans index, the sheets for plans 002 through 005, "For shelters" with its fundraising starter and donor update, and the adopter checklist plus the paperwork, training, and insurance sheets (`site/`) |
| 12 | The Plan 001 guide, including the medium size check a volunteer prints before cutting. The guide is picture-first (`plans/001-shelter-cot/guide.html`). The size check (`site/plans/001-shelter-cot/size/`) asks whether the draft footprint fits a spot. It is not a small or large plan. |
| 14 | The software preview: one fictional stray-dog call stepped from dispatch to shelter intake (`site/software/`) |
| 16 | The build, which gathers the pages and guides into `dist/` (`scripts/build-site.sh`) |
| 18 | The gate: HTML validation, link checks, smoke checks and browser tests that every push must pass (`scripts/test-site.sh`, `.github/workflows/site.yml`) |
| 20 | The host: Cloudflare Pages, which serves the checked files as whiskerandwrench.com (`docs/OPERATIONS.md`) |
| 22 | The reader's view of the guide: the stepper, which remembers the current step (`plans/001-shelter-cot/guide.js`) |
| 24 | The printable shopping list for one trip to the hardware store |
| 26 | The PVC shelter cot: a pipe frame, a mesh bed and four capped legs (`plans/001-shelter-cot/README.md`). Planned: draft, not yet build-tested |

Left off as their own numerals: `demo.html`, the 404 page, and the research and business notes in `docs/`. The plan sheets and adopter pages are part of numeral 10. The size check is part of numeral 12. Installed shelter and adopter apps are still research only, so they are not drawn.

## How it is made

`plate.svg` is drawn by hand as SVG: there is no generator in this repository. It loads no external fonts, images, or scripts. When a part the plate shows is added, removed, or renamed, edit the figure and the key in the same change.

```bash
bash constitution/scripts/check_drawings.sh .
```

## Drawing set

None yet. The constitution asks for a dimensioned drawing set once a repository holds CAD for a physical component. This repository holds no CAD: the cot is described by its guide and cut list, and its lengths are calculated, not measured. Add the set here when a plan gets a CAD model.
