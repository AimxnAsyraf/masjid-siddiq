/* Builds assets/js/vendor/three-hero.js: only the parts of three.js that hero3d.js uses,
   so visitors download about a third of the full library.
   Run it once after changing the three.js version or the list below:

     npm install                 (project folder: installs three.js)
     cd tools && npm install     (first time only)
     npm run three                                                                       */
import { build } from 'esbuild';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets/js/vendor/three-hero.js');
const USED = ['WebGLRenderer', 'Scene', 'PerspectiveCamera', 'Group', 'Object3D', 'InstancedMesh', 'Shape', 'Path',
  'ExtrudeGeometry', 'MeshMatcapMaterial', 'MeshBasicMaterial', 'CanvasTexture', 'Color', 'SRGBColorSpace', 'DynamicDrawUsage'];

const { version } = JSON.parse(await readFile(path.join(ROOT, 'node_modules/three/package.json'), 'utf8'));
await build({
  stdin: { contents: `export { ${USED.join(', ')} } from 'three';`, resolveDir: ROOT },
  bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none', outfile: OUT,
  banner: { js: `/* three.js ${version}, trimmed by tools/build-three.mjs. Copyright 2010-2026 three.js authors. SPDX-License-Identifier: MIT (https://github.com/mrdoob/three.js/blob/dev/LICENSE) */` },
});
const js = await readFile(OUT);
console.log(`three.js ${version}: ${((await stat(OUT)).size / 1024).toFixed(0)} KB, ${(gzipSync(js, { level: 9 }).length / 1024).toFixed(0)} KB compressed`);
