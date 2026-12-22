import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const locations = new Map([
  ['/', 'examples/index.html'],
  ['/style.css', 'examples/style.css'],
  ['/viewer.js', 'examples/viewer.js'],
  ['/fixture.js', 'examples/fixture.js'],
  ['/site.json', 'examples/site.json'],
  ['/src/grid-router.js', 'src/grid-router.js'],
  ['/src/spatial.js', 'src/spatial.js'],
  ['/vendor/three.module.js', 'node_modules/three/build/three.module.js'],
  ['/vendor/three.core.js', 'node_modules/three/build/three.core.js'],
  ['/vendor/addons/controls/OrbitControls.js', 'node_modules/three/examples/jsm/controls/OrbitControls.js']
]);
const types = { html: 'text/html', css: 'text/css', js: 'application/javascript', json: 'application/json' };
const host = '127.0.0.1';
const port = Number(process.env.NUFE_DEMO_PORT ?? 4173);
const root = new URL('../', import.meta.url);
if (!existsSync(new URL('node_modules/three/build/three.module.js', root))) {
  console.error('Install the pinned dependency with npm ci before starting the example.');
  process.exit(1);
}

createServer((request, response) => {
  const pathname = new URL(request.url, 'http://' + host).pathname;
  const entry = locations.get(pathname);
  if (!entry || !['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(404).end();
    return;
  }
  const file = fileURLToPath(new URL(entry, root));
  const mime = types[entry.split('.').at(-1)];
  response.writeHead(200, {
    'Content-Type': mime + '; charset=utf-8',
    'Content-Length': statSync(file).size,
    'X-Content-Type-Options': 'nosniff'
  });
  if (request.method === 'HEAD') response.end();
  else createReadStream(file).on('error', () => response.destroy()).pipe(response);
}).listen(port, host, () => console.log('http://' + host + ':' + port));
