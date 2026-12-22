import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { routeFinder } from '../src/grid-router.js';
import { gridIndex, gridPosition, projectedToLocal, renderPosition } from '../src/spatial.js';
import { heightAt, makeGrid } from './fixture.js';

const canvas = document.querySelector('#scene');
const status = document.querySelector('#status');
const destination = document.querySelector('#destination');
const overview = document.querySelector('#overview');
const planView = document.querySelector('#plan');

async function start() {
  const response = await fetch('./site.json');
  if (!response.ok) throw new Error('The example site could not be loaded.');
  const site = await response.json();
  const { grid, origin, buildings, stops, barrier } = site;
  const { plan, heights } = makeGrid(site);
  const route = routeFinder(plan, heights, grid.width);

  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene();
  scene.background = new T.Color('#dce9e4');
  scene.add(new T.HemisphereLight(0xffffff, 0x746652, 2.2));
  const sun = new T.DirectionalLight(0xffedd2, 2);
  sun.position.set(-15, 40, 15);
  scene.add(sun);

  const camera = new T.PerspectiveCamera(44, 1, 0.1, 250);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(21, 0, -17);
  controls.minDistance = 14;
  controls.maxDistance = 125;
  controls.maxPolarAngle = Math.PI * 0.48;
  const resize = () => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    draw();
  };
  const draw = () => renderer.render(scene, camera);
  const setView = (position) => {
    controls.target.set(21, 0, -17);
    camera.position.set(...position);
    controls.update();
    draw();
  };

  const terrain = new T.PlaneGeometry(44, 36, 88, 72);
  terrain.rotateX(-Math.PI / 2);
  terrain.translate(22, 0, -17);
  const vertices = terrain.getAttribute('position');
  const colours = [];
  const greens = [new T.Color('#83a78e'), new T.Color('#acc49c')];
  const pathColour = new T.Color('#d0c2a1');
  const damp = new T.Color('#649894');
  for (let i = 0; i < vertices.count; i++) {
    const east = vertices.getX(i);
    const north = -vertices.getZ(i);
    const height = heightAt(east, north);
    vertices.setY(i, height);
    const betweenBanks = east >= barrier[0] && east <= barrier[2] && north >= barrier[1] && north <= barrier[3];
    const nearPath = Math.abs(north - 7) < 1 || Math.abs(north - 28) < 1;
    const colour = betweenBanks ? damp : nearPath ? pathColour : greens[0].clone().lerp(greens[1], height / 3.7);
    colours.push(colour.r, colour.g, colour.b);
  }
  terrain.setAttribute('color', new T.Float32BufferAttribute(colours, 3));
  terrain.computeVertexNormals();
  scene.add(new T.Mesh(terrain, new T.MeshStandardMaterial({ vertexColors: true })));

  for (const building of buildings) {
    const [east, north] = projectedToLocal(...building.centre, origin);
    const [width, depth, height] = building.size;
    const mesh = new T.Mesh(new T.BoxGeometry(width, height, depth),
      new T.MeshStandardMaterial({ color: building.colour }));
    mesh.position.set(...renderPosition(east, north, height / 2 + heightAt(east, north)));
    scene.add(mesh);
  }

  const routeGroup = new T.Group();
  scene.add(routeGroup);
  const routeMaterial = new T.MeshBasicMaterial({ color: '#b23925' });
  const startCell = gridIndex(...projectedToLocal(...site.start, origin), grid);
  const cellPosition = (cell, lift) => new T.Vector3(
    ...renderPosition(...gridPosition(cell, grid), heights[cell] / 100 + lift)
  );
  for (const name of Object.keys(stops)) destination.add(new Option(name));
  function updateRoute() {
    for (const child of [...routeGroup.children]) {
      child.geometry.dispose();
      routeGroup.remove(child);
    }
    const goal = gridIndex(...projectedToLocal(...stops[destination.value], origin), grid);
    const cells = route(startCell, goal);
    for (let index = 1; index < cells.length; index++) {
      const from = cellPosition(cells[index - 1], 0.14);
      const to = cellPosition(cells[index], 0.14);
      const segment = new T.Mesh(new T.CylinderGeometry(0.095, 0.095, from.distanceTo(to), 6), routeMaterial);
      segment.position.copy(from).lerp(to, 0.5);
      segment.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), to.sub(from).normalize());
      routeGroup.add(segment);
    }
    for (const cell of [startCell, goal]) {
      const marker = new T.Mesh(new T.SphereGeometry(0.43, 14, 10), routeMaterial);
      marker.position.copy(cellPosition(cell, 0.43));
      routeGroup.add(marker);
    }
    status.textContent = cells.length
      ? destination.value + ' · ' + ((cells.length - 1) / grid.scale).toFixed(1) + ' m along the grid'
      : destination.value + ' · no traversable route';
    draw();
  }

  controls.addEventListener('change', draw);
  destination.addEventListener('change', updateRoute);
  overview.addEventListener('click', () => setView([57, 39, 37]));
  planView.addEventListener('click', () => setView([21, 73, -16.99]));
  new ResizeObserver(resize).observe(canvas);
  setView([57, 39, 37]);
  updateRoute();
  resize();
  destination.disabled = overview.disabled = planView.disabled = false;
}

start().catch((error) => { status.textContent = 'Unable to display the example. ' + error.message; });
