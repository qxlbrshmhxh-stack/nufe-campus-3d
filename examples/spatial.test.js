import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { routeFinder } from '../src/grid-router.js';
import { gridIndex, gridPosition, northUpRasterBounds, projectedToLocal, renderPosition } from '../src/spatial.js';
import { makeGrid } from './fixture.js';

const site = JSON.parse(readFileSync(new URL('./site.json', import.meta.url)));
const { grid, origin } = site;
const { plan, heights } = makeGrid(site);
const cell = (coordinate) => gridIndex(...projectedToLocal(...coordinate, origin), grid);

test('local axes, raster indexing and bounds', () => {
  assert.deepEqual(projectedToLocal(680004, 3550006, origin), [4, 6]);
  assert.deepEqual(renderPosition(4, 6, 2), [4, 2, -6]);
  assert.deepEqual(gridPosition(cell(site.start), grid), [4, 6]);
  assert.equal(gridIndex(-1, 0, grid), -1);
});

for (const [name, target] of Object.entries(site.stops)) {
  test('a traversable route reaches ' + name, () => {
    const route = routeFinder(plan, heights, grid.width)(cell(site.start), cell(target));
    assert.equal(route[0], cell(site.start));
    assert.equal(route.at(-1), cell(target));
    for (let i = 1; i < route.length; i++) {
      const [x0, y0] = gridPosition(route[i - 1], grid);
      const [x1, y1] = gridPosition(route[i], grid);
      assert.equal(Math.abs(x1 - x0) + Math.abs(y1 - y0), 0.5);
      assert.ok(plan[route[i]] < 128);
      assert.ok(Math.abs(heights[route[i]] - heights[route[i - 1]]) <= 40);
    }
  });
}
test('a blocked set of cells returns no route', () => {
  const blocked = new Uint8Array([3, 128, 3, 128, 128, 128]);
  assert.equal(routeFinder(blocked, new Int16Array(6), 3)(0, 2).length, 0);
});

test('north-up raster bounds use the outer pixel edges', () => {
  const result = northUpRasterBounds([30, 0, 0, -30, 680015, 3550045], 2, 2, origin);
  assert.deepEqual(result, { west: 0, north: 60, east: 60, south: 0 });
  assert.throws(() => northUpRasterBounds([30, 1, 0, -30, 680015, 3550045], 2, 2, origin), RangeError);
});
