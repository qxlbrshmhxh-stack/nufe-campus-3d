import { gridPosition, projectedToLocal } from '../src/spatial.js';

export function heightAt(east, north) {
  const slope = Math.max(0, east - 13) * 0.095;
  return slope + 0.32 * Math.sin(north / 8) + 0.35;
}

export function makeGrid(site) {
  const { grid, origin, barrier, buildings } = site;
  const footprints = buildings.map(({ centre, size }) => ({
    centre: projectedToLocal(...centre, origin), size
  }));
  const count = grid.width * grid.height;
  const plan = new Uint8Array(count);
  const heights = new Int16Array(count);
  for (let i = 0; i < count; i++) {
    const [x, y] = gridPosition(i, grid);
    heights[i] = Math.round(heightAt(x, y) * 100);
    const behindBarrier = x >= barrier[0] && x <= barrier[2] && y >= barrier[1] && y <= barrier[3];
    const insideBuilding = footprints.some(({ centre, size }) =>
      Math.abs(x - centre[0]) <= size[0] / 2 && Math.abs(y - centre[1]) <= size[1] / 2);
    const preferred = Math.abs(y - 7) <= 1 || Math.abs(y - 28) <= 1;
    plan[i] = behindBarrier || insideBuilding ? 128 : preferred ? 3 : 4;
  }
  return { plan, heights };
}
