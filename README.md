# NUFE Campus 3D

**Geospatial Reconstruction and Interactive Spatial Visualisation**

NUFE Campus 3D reconstructs the Xianlin campus of Nanjing University of Finance and Economics in Nanjing, China. The project investigates how a campus can be represented as a connected three-dimensional environment when the available evidence varies in resolution and reliability. The reconstruction combines projected GIS layers, coarse terrain, source-guided building modelling and a browser-based spatial viewer. This portfolio documents the sealed **Z30F / 4281** environment build of 18 December 2026.

![Oblique view of the central campus, showing residence blocks behind a tree-lined road and a water corridor](docs/images/central-campus-oblique.jpg)

*Z30F web runtime. This oblique view shows how the central residential blocks, activity-centre precinct, road crossings and water corridor meet in the reconstructed scene.*

## Research motivation and questions

The project grew out of my interest in urban space, campus environments and digital reconstruction. I wanted to examine how everyday places connect across changes in elevation and how those relationships can be communicated at both campus and pedestrian scales.

- How can terrain, footprints, road mapping and oblique reference images inform a single coherent 3D scene?
- How should differences in coordinate reference, scale and the meaning of an outline be resolved across sources?
- Which scene details help communicate building form, landscape and pedestrian connectivity?
- Where do additional geometric and material detail improve spatial legibility, and what is their cost in a browser?
- How can photographs, site observations and repeatable route checks identify specific reconstruction discrepancies?

## Spatial data and georeferencing

The authoring workspace contains ArcGIS project files, projected vector layers for footprints and site features, a georeferenced reference GeoTIFF with a world file, OpenStreetMap extracts and terrain rasters. The project records identify ASTER elevation as a coarse terrain input, and the archived projected and campus-clipped DEM world files specify 30 m cells. The precise ASTER product release and original tile identifier remain unconfirmed.

The raw OSM road export has a geographic WGS 84 definition. The reprojected roads, footprint work and reference map use **WGS 84 / UTM zone 50N (EPSG:32650)** in metres. The GIS-driven Blender baseline subtracts a fixed projected origin and preserves orientation and metre scale. In the browser, the local east, north and elevation axes map to `(x, -z, y)` in Three.js. An earlier similarity fit was rejected after an approximately 9.81 m RMS control-point residual. The later GeoTIFF overlay was a visual alignment check on selected features and did not establish survey accuracy. See [methods and source evidence](docs/methods.md).

## Terrain, buildings and scene integration

The workflow used the DEM for broad terrain relief and locally reconciled the vertical relationships of roads, terraces, bridges, building entrances and shorelines. At selected sites the reconstruction combined terrain samples with photograph interpretation and constraints from adjoining surfaces. Building forms were developed from footprints, reference imagery, modelled components and procedural detailing. The geometry of façades, roofs, landscape elements and fine features varies in evidential support.

In Blender, projected footprints, terrain and modelled elements were assembled in a shared local frame. Later offline scripts and browser-scene revisions refined the combined map. Z30F retains separate geometry, height, surface and navigation data so that rendered appearance and movement constraints can be evaluated together.

![Workflow from GIS and reference evidence through local scene authoring, a web runtime and iterative checks](docs/images/workflow.svg)

## Web visualisation and interactive exploration

The full scene uses ES modules, Three.js 0.180.0, WebGL, HTML, CSS and a local Node.js HTTP server. The authoring and earlier web development workspace also contains Blender Python tools, standalone Python and Node.js scene preparation scripts, and a TypeScript/Vite scaffold. The sealed Z30F runtime entry point is JavaScript.

The viewer decodes packed geometry and reads a local height grid, surface classes and destination metadata. It uses first-person camera control, a campus map and destination selection. A worker computes weighted A* routes over the same half-metre grid used for movement. Surface classes and local height steps influence admissibility and cost. Rendering strategies include instanced vegetation, spatial visibility limits and conservative occlusion around selected opaque building sections.

## Results and demonstration

![Library frontage and plaza in the Z30F first-person viewer](docs/images/library-plaza.jpg)

*Library and forecourt. The first-person view shows the relationship between the entrance steps, central volume and plaza. The interface includes location feedback and a minimap.*

| View | Spatial detail |
| --- | --- |
| [Administrative building](docs/images/administration.jpg) | Approach across the forecourt and the relationship between tower and lower adjoining volumes. |
| [Central crossing](docs/images/central-crossing.jpg) | Road and footway continuity at a bridge approach, including paving, crossing alignment and planting. |
| [Swan Lake](docs/images/swan-lake.jpg) | A pedestrian-scale view of the bank, path, water and building edges, with the original navigation interface. |

The images are archived exterior captures from the sealed campus scene. In the library, administration and Swan Lake views, the minimap is drawn from the scene's own surface grid. The oblique and central-crossing views show the scene with the interface hidden. I took the on-site campus reference photographs, including those used for façades, roads, landscaping and paving. Campus reconstruction drew in part on map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License. The [capture provenance notes](docs/capture-provenance.md) distinguish source references, runtime materials and visible content. The [historical verification results](docs/verification.md) describe the prior tests and their device-specific scope.

## Installation and reproduction

The lightweight terrain and route explorer uses the original outdoor routing algorithm on **synthetic input**. It demonstrates local coordinate mapping, terrain and massing display, obstacle-aware routing, destination switching and camera controls. The full campus scene requires the separately maintained project and its resource collection.

With Node.js 20 or later, npm and a WebGL 2 browser:

```sh
npm ci
npm test
npm start
```

Open `http://127.0.0.1:4173/`. Select a destination to redraw the route. Use **Oblique view**, **Plan view**, drag and scroll to inspect the terrain. The example loads its data and pinned Three.js dependency locally after installation. See the [release inventory](docs/release-inventory.md) for the source extracts and assets.

## Personal contribution and AI-assisted development

I defined the campus areas and spatial relationships to investigate, gathered and organised aerial and ground reference material, and used photographs and site observations to review building placement, access, terrain transitions and scene scale. I identified discrepancies, specified local corrections and reviewed successive visual and navigation results with an emphasis on the pedestrian experience.

AI-assisted development contributed to implementation drafts, modelling and revision scripts, procedural geometry and some material-development iterations. The original project combines my research direction, reference interpretation and review with assisted implementation and asset work. The archived records do not support a per-file attribution of all modelling or code.

## Limitations and future work

The campus model is an interpreted reconstruction. Terrain heights are relative to the scene and no surveyed vertical datum or accuracy standard has been established. Steps, ramps and slopes are especially sensitive to the gap between DEM resolution and pedestrian-scale detail. Photo perspective, hidden features and inferred finishes also affect local interpretation. The original route checks cover selected corridors, and the performance measurements apply to the recorded machine and test sequence. A next research step would be independent check points and elevation observations, followed by systematic residual reporting and comparable rendering benchmarks across devices.
