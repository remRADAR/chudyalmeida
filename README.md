# Chudy Almeida

Source-aware editorial artist portfolio for **Chudy Almeida** (Piedade Almeida Tamele), a Mozambican singer and songwriter from Maputo.

The project is adapted from the reusable React/Vite editorial portfolio baseline. It includes a home page, catalogue, release detail routes, press archive, official media archive, artist profile and EPK surface.

## Content policy

Public facts are recorded in [`docs/chudy-almeida-source-of-truth.md`](docs/chudy-almeida-source-of-truth.md) and represented in `src/content/`. Platform links are kept explicit. Unconfirmed credits, incomplete catalogue details, booking scope and uncleared photography are marked as open items instead of being guessed.

**Asset rule:** every file in `public/media/` must be traceable to the artist or management. The repository currently ships only `placeholder-art.svg`. A previous revision contained 17 images that were byte-identical to another artist's project; they were removed, and a test now fails if any non-placeholder file appears there.

## Visual direction

The design study is **After-dark Maputo editorial**: near-black surfaces, warm bone type, a papaya-coral signal color, oversized condensed typography and ruled archive structure. Cleared artist photography and approved release artwork can replace the abstract asset-pending treatment later — register them in `src/lib/artwork.js` and every component picks them up.

## Documentation

| Document | Contents |
|---|---|
| [`docs/FINAL_IMPLEMENTATION_REPORT.md`](docs/FINAL_IMPLEMENTATION_REPORT.md) | what was found, fixed and left open |
| [`docs/WEBSITE_ARCHITECTURE.md`](docs/WEBSITE_ARCHITECTURE.md) | routes, components, data flow, EPK |
| [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) | tokens, type, colour, motion |
| [`docs/COMPONENT_REGISTRY.md`](docs/COMPONENT_REGISTRY.md) | every reusable component |
| [`docs/INTERACTION_AND_MOTION.md`](docs/INTERACTION_AND_MOTION.md) | behaviour and animation |
| [`docs/CONTENT_AND_ASSET_SCHEMA.md`](docs/CONTENT_AND_ASSET_SCHEMA.md) | data shapes and approval states |
| [`docs/TEST_AND_ACCEPTANCE_REPORT.md`](docs/TEST_AND_ACCEPTANCE_REPORT.md) | executed test results |
| [`docs/RADARKIT_WEBSITE_ENGINE_REFERENCE.md`](docs/RADARKIT_WEBSITE_ENGINE_REFERENCE.md) | handover spec for the RADAR Website Engine |

## Commands

```bash
npm ci
npm test        # 26 content-integrity tests
npm run build   # production bundle
npm run epk     # regenerate the EPK PDF
npm run dev
```

The project is not published by this repository setup. Deployment and domain configuration remain intentionally separate until artist or management approval is available.
