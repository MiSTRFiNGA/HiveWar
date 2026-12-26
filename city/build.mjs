// Bundles city/main.js and three.js (MIT) into city3d.js, a plain script the game loads.
//   node city/build.mjs            needs three and esbuild: uses the copies in D:/Dev/ProcThreeTree
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const tools = process.env.CITY_MODULES || 'D:/Dev/ProcThreeTree/node_modules';
const here = dirname(fileURLToPath(import.meta.url));
const esbuild = createRequire(resolve(tools, 'x.js'))('esbuild');
await esbuild.build({
  entryPoints: [resolve(here, 'main.js')], outfile: resolve(here, '../city3d.js'), bundle: true, minify: true, format: 'iife', target: 'es2020',
  alias: { three: resolve(tools, 'three/build/three.module.js') }, legalComments: 'eof',
});
