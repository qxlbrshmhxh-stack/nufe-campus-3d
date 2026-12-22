# Verification

## Archived campus build

The Z30F acceptance and independent restoration records are dated 18 December 2026. The restoration used Windows x64, Node.js 24.24.0 and Microsoft Edge. On that system the restored build reached an interactive page in about 32.2 seconds. The archive records 26 destinations, ten HTTP-to-disk content checks and no browser script or HTTP failures during that restoration sequence.

The main build's archive records 28 successful movement trials (23 walking, five cycling) totalling 1,260.33 m. Separate grid and geometry sampling covered 286 selected route segments. The reported movement trials and numerical checks are distinct and cover specific paths. They do not quantify geographic positional accuracy.

At 1280 × 720 on an AMD Radeon 780M, the archive reports per-view average frame rates of 58.47–60.03 fps across ten camera turns, with 95th-percentile frame times of 16.8–17.2 ms. Across the 28 movement trials, per-trial averages ranged from 55.67 to 60.95 fps and the longest recorded frame was 97.2 ms. These archived measurements describe one test environment. The corresponding runtime files include 135,214,909 bytes of compressed scene geometry, 8,425,200 bytes of surface classes and 16,850,400 bytes of signed height samples. Startup, asset loads and transitions can cause longer frames.

## Portfolio example

The runnable example covers local coordinate conversion, half-metre grid indexing, north-up raster bounds, three destinations, legal moves and a disconnected destination. The example passed its browser smoke check on Windows with Node.js 24.24.0 and Edge 159.0.4402.72 at 1280 × 800 with software WebGL 2. The three route selections, oblique and plan presets, and mouse orbit were checked. No browser errors or external requests were recorded. The campus figures are versioned archived captures. The full campus was not rerun for this release because the runtime requires the excluded asset collection.
