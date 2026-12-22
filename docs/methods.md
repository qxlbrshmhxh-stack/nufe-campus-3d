# Methods and source evidence

## Version and evidence chain

Z30F / 4281, sealed on 18 December 2026, is the reference environment build. Its acceptance report identifies map fingerprint `8f257379e2ac3cfb921d`. The separately restorable checkpoint confirms the same build. The underlying combined Blender scene is an authoring baseline. Later site and scene revisions are represented in the Z30F offline scripts and web assets. The subsequent 4284 candidate reuses the 4281 environment and adds a separate interaction layer.

| Source class | Role in the project | Workspace evidence |
| --- | --- | --- |
| Project-authored GIS | Digitised building, shoreline, plaza and landscape geometry | ArcGIS project, projected shapefile definitions and the GIS rebuild/basemap reports |
| OpenStreetMap | Geographic road input and supplementary building and green-space reference | Raw road and processed UTM `.prj` files, OSM extract metadata, OSM road network report |
| Elevation raster | Regional relief and initial terrain reference | Projected and clipped DEM GeoTIFFs and 30 m world files, ground-height and terrain-interface reports |
| Georeferenced basemap | Independent visual overlay of digitised footprints and water edges | GeoTIFF/world-file pair and georeferencing QA report |
| Campus aerial and on-site photographs | Visual interpretation of placement, massing, façade details, crossings and site relationships | Indexed references, annotated site-review records and rendered comparison captures |
| Modelled and procedural assets | Explicit representation of structure, materials, vegetation and other elements | Combined Blender baseline, building revision notes, scene-preparation scripts and web scene modules |

The OSM project inputs are credited to [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). An archived overlay identifies Esri and imagery providers in its map attribution. Redistribution terms for that raster and the individual reference photographs were not established. The archive identifies the coarse terrain as ASTER, but a complete upstream product, tile and vertical-datum record was unavailable.

## Horizontal and vertical conventions

The OSM raw road projection file specifies geographic WGS 84 in degrees. Projected road and building layers specify WGS 84 / UTM 50N in metres. The historical GIS rebuild states `x = E − E₀` and `y = N − N₀` with unity scale and zero rotation. The preceding four-point similarity fit was stopped after the reported RMS residual of 9.8115 m. Its rotated and scaled output was not used for the translation-only rebuild. The reference-map QA documents the pixel-centre versus pixel-corner distinction in GeoTIFF/world-file extents, approximately 0.143 m for that image. That is a raster convention difference, not a measured positional error.

The terrain reports distinguish the source DEM from relative building and road levels. Ground-contact checks sampled multiple places inside a footprint and used the median as an initial indicator. Targeted ground repair applied terrace, road and bridge constraints and blended them into nearby terrain. Photo-derived interpretation filled gaps around entrances and walkways. Treat the resulting height field as a model of local levels.

## Web scene and review

The confirmed runtime loads packed geometry, a surface classification grid, a signed height grid in centimetres and destinations against a shared local scene origin. Grid rows run southward from the north bound. Three.js maps local east to X, up to Y and north to negative Z. Camera control, terrain contact and routing use the same spatial conventions. Geometry detail, material variation, instancing and occlusion were balanced by reviewing exterior views and testing selected routes.

Spatial checks included footprint and shoreline overlays, building-to-ground contacts, photo-to-scene view comparisons and navigation regression. For the corridor between Central Residence Building 1 and the Student Activity Centre, the records trace discrepancies through road reconnection, crossing placement and grade transitions, then retest walking and cycling through the revised area. The photo composites remain in the source archive pending rights clearance.
