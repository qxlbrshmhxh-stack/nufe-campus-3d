// Coordinate conventions transcribed from the GIS rebuild and Z30F world loader.
// The origin is supplied by the caller. The example uses synthetic coordinates.
export function projectedToLocal(easting, northing, origin) {
  return [easting - origin[0], northing - origin[1]];
}

export function renderPosition(east, north, elevation) {
  return [east, elevation, -north];
}

export function gridIndex(east, north, grid) {
  const column = Math.round((east - grid.west) * grid.scale);
  const row = Math.round((grid.north - north) * grid.scale);
  if (column < 0 || row < 0 || column >= grid.width || row >= grid.height) return -1;
  return row * grid.width + column;
}

export function gridPosition(index, grid) {
  return [
    grid.west + (index % grid.width) / grid.scale,
    grid.north - Math.floor(index / grid.width) / grid.scale
  ];
}

// World-file values use the centre of the upper-left pixel. This north-up
// audit matches the original GeoTIFF/world-file comparison.
export function northUpRasterBounds(values, width, height, origin) {
  if (values.length !== 6 || !values.every(Number.isFinite)
      || !Number.isInteger(width) || width <= 0
      || !Number.isInteger(height) || height <= 0) {
    throw new RangeError('Provide six finite world-file values and positive integer dimensions.');
  }
  const [dx, rowRotation, columnRotation, dy, easting, northing] = values;
  if (dx <= 0 || dy >= 0 || rowRotation !== 0 || columnRotation !== 0) {
    throw new RangeError('Expected a north-up world file with no raster rotation.');
  }
  const [west, north] = projectedToLocal(easting - dx / 2, northing - dy / 2, origin);
  return { west, north, east: west + dx * width, south: north + dy * height };
}
