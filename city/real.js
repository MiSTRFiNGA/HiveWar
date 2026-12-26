// Real-looking surfaces: photo colour, bump and shine for every wall and floor, and rain water lying in the low places.
import * as THREE from 'three';

const PUDDLE = 256;

// Soft cloudy noise that repeats, for where the water lies.
function clouds() {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = PUDDLE;
  const d = g.createImageData(PUDDLE, PUDDLE), grid = n => Array.from({ length: n * n }, (_, i) => (Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1).map(Math.abs);
  const layers = [[4, 0.5], [8, 0.27], [16, 0.15], [32, 0.08]].map(([n, k]) => [n, k, grid(n)]), ease = t => t * t * (3 - 2 * t);
  for (let y = 0; y < PUDDLE; y++) for (let x = 0; x < PUDDLE; x++) {
    let v = 0;
    for (const [n, k, a] of layers) {
      const u = x / PUDDLE * n, w = y / PUDDLE * n, i = Math.floor(u), j = Math.floor(w), p = ease(u - i), q = ease(w - j), at = (e, f) => a[(f % n) * n + e % n];
      v += k * ((at(i, j) * (1 - p) + at(i + 1, j) * p) * (1 - q) + (at(i, j + 1) * (1 - p) + at(i + 1, j + 1) * p) * q);
    }
    const o = (y * PUDDLE + x) * 4; d.data[o] = d.data[o + 1] = d.data[o + 2] = v * 255; d.data[o + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

let water = null;
// Rain on a floor: darker everywhere, mirror-smooth where the puddles lie. `much` 0 is dry, 1 is flooded.
function wet(material, much) {
  water = water || clouds();
  material.onBeforeCompile = s => {
    s.uniforms.puddle = { value: water }; s.uniforms.much = { value: much };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vGround;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGround = position.xz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vGround; uniform sampler2D puddle; uniform float much;')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float pool = texture2D(puddle, vGround * .031).r * .66 + texture2D(puddle, vGround.yx * .11).r * .34;
        pool = smoothstep(.63 - much * .2, .75 - much * .2, pool + (1. - diffuseColor.g) * .06);
        diffuseColor.rgb *= mix(.74, .5, pool); roughnessFactor = mix(roughnessFactor * .72, .07, pool);`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = pool * .6; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .9 + vec3(.15, .16, .175), pool);   // water seen from above mirrors more than it should, so it reads as wet`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, nonPerturbedNormal, pool * .8));');
  };
  material.customProgramCacheKey = () => 'wet' + much;
  return material;
}

// One surface from its pictures; any that is missing is simply left out.
export function surface({ map, bump, shine, plain, rain = 0, metal = 0, rough = 0.9 }) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: map || null, normalMap: bump || null, roughnessMap: shine || null, roughness: shine ? 1 : rough, metalness: metal });
  if (!map) m.color.set(plain);
  for (const t of [map, bump, shine]) if (t) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
  return rain ? wet(m, rain) : m;
}

// The sky photo as light from every side, so metal and water have something to mirror.
export function skyLight(renderer, picture) {
  picture.mapping = THREE.EquirectangularReflectionMapping;
  const maker = new THREE.PMREMGenerator(renderer), light = maker.fromEquirectangular(picture).texture;
  maker.dispose(); picture.dispose();
  return light;
}
