# Release inventory

| Included material | Provenance and scope |
| --- | --- |
| `src/grid-router.js` | Outdoor weighted A* extracted from Z30F `route.js`. The browser worker and indoor routing branch are omitted from the extract. |
| `src/exterior-visibility.js` | Conservative occlusion and bounds calculations from Z30F `blockview4.js`. This is a source exhibit. |
| `src/spatial.js` | Small, data-independent adaptations of the GIS-to-local translation, north-up world-file bounds, Z30F grid indexing and renderer axis conventions. |
| `examples/` | Portfolio-only example with invented projected coordinates, terrain, footprint sizes and destinations. It exercises the outdoor algorithm and uses Three.js 0.180.0 as a pinned dependency. |
| `docs/images/central-campus-oblique.jpg` | Z30F runtime capture, `seal30-ac1-aerial.jpg`. |
| `docs/images/library-plaza.jpg` | Z30F runtime capture, `seal30-stop4.jpg`. |
| `docs/images/administration.jpg` | Z30F runtime capture, `seal30-stop11.jpg`. |
| `docs/images/central-crossing.jpg` | Z30F runtime capture, `seal30-ac1-bridgeE.jpg`. |
| `docs/images/swan-lake.jpg` | Z30F runtime capture, `seal30-stop5.jpg`. |
| `docs/images/workflow.svg` | Diagram based on the archived GIS, modelling, web preparation and QA evidence. |

The five exterior screenshots are the unchanged, flattened Z30F render captures. The three navigational overlays use the project's own surface grid. The [capture provenance notes](capture-provenance.md) document the self-shot reference photographs and the verification of procedural foliage and photo-derived road materials. Third-party packages are installed from their source distributions. The repository includes no new project licence.

## Exclusions

The full Blender scenes and backups, packed campus geometry, raw GIS and elevation rasters, photo and aerial collections, on-screen photo overlays, vegetation and material source assets, third-party models with unverified distribution rights, indoor plans, gameplay, original server configuration, credentials, personal notes, dependency caches and original Git history remain outside the repository. These exclusions apply to the private release as well. Running the full campus requires the separately maintained authoring and runtime assets.
