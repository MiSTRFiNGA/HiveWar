// Out of the city and into the hive: the reactor (level 6), the gate, the bone fields, the brood caverns and the Queen's chamber
// (7 to 10). Bone, hose and black metal, the same growth that climbs the houses.
import { Vector3 } from 'three';
import { rgb } from './shapes.js';
import { hero } from './heroes.js';
import { hose, overrun, ribcage, spine, tendon } from './biomech.js';
import { ROAD, BLOCK } from './size.js';

const FAR = -BLOCK, SIDES = [-1, 1], PALE = '#a9d4ff';
const BONE = rgb('#a39d8f'), BONE_DARK = rgb('#4d4a44'), STEEL = rgb('#4b5257'), COLD = rgb('#9fc4dd');

// The road down the middle is paler than its edges, so dark bodies stand out on it.
function ground(pile, road, side, size) {
  pile.flat(road, -ROAD, ROAD, 0, FAR, 0, size, [1, 1, 1]);
  for (const s of SIDES) {
    pile.flat(side, Math.min(s * ROAD, s * 60), Math.max(s * ROAD, s * 60), 0, FAR, 0.05, size, [0.5, 0.5, 0.52]);
    hose(pile, [[s * (ROAD + 0.15), 0.12, 0.6], [s * (ROAD + 0.35), 0.16, FAR * 0.33], [s * (ROAD + 0.05), 0.12, FAR * 0.66], [s * (ROAD + 0.15), 0.12, FAR - 0.6]], 0.3, undefined, 7);
  }
}

// A wall of the hive on both sides, in leaning panels with a bone rib at every joint. `out` metres past the kerb, `high` metres tall.
function walls(pile, rnd, mat, out, high, shade = [1.7, 1.7, 1.75]) {
  const step = BLOCK / 8;
  for (const s of SIDES) {
    const foot = s * (ROAD + out), top = foot + s * 1.8, low = shade.map(v => v * 0.45);
    for (let i = 0; i < 8; i++) {
      const z0 = -i * step, z1 = z0 - step, [a, b] = s < 0 ? [z0, z1] : [z1, z0];
      pile.quad(mat, [foot, 0, a], [foot, 0, b], [top, high, b], [top, high, a], [i, 0, i + 1, high / step], shade, low);
      const h = high * (0.95 + rnd() * 0.2), r = 0.34 + rnd() * 0.12;
      pile.tube('bone', [[foot, 0, z0, r * 1.5], [foot - s * 0.75, h * 0.3, z0, r], [foot - s * 0.55, h * 0.65, z0, r * 0.85], [foot + s * 0.7, h, z0, r * 0.6], [foot + s * 2.4, h * 1.06, z0, r * 0.1]], BONE_DARK, BONE, 8, j => j * 0.4);
    }
    pile.flat(mat, Math.min(top, s * 60), Math.max(top, s * 60), 0, FAR, high, step, low);
  }
}

// Hoses lying across the floor beside the road, never on it.
function litter(pile, rnd, count, out) {
  for (const s of SIDES) for (let i = 0; i < count; i++) {
    const z = -rnd() * BLOCK, w = (rnd() - 0.5) * 9, r = 0.12 + rnd() * 0.22, near = ROAD + 0.8 + rnd();
    hose(pile, [[s * (ROAD + out), 1 + rnd() * 2, z], [s * (ROAD + out * 0.7), r, z + w * 0.3], [s * (near + 0.6), r, z + w * 0.7], [s * near, r * 0.8, z + w]], r, undefined, 7);
  }
}

export function reactorBlock({ rnd, pile, lights, place, nth }, look) {
  ground(pile, 'steel', 'steel', 8);
  walls(pile, rnd, 'bio_skin', 12.5, 10);
  for (const s of SIDES) {
    const core = (nth + (s > 0 ? 1 : 0)) % 2 === 0;
    for (let z = -5; z > FAR; z -= 8) { hero(place, pile, 'pod', s, z - 2 - rnd() * 1.5, rnd() * 0.8); lights.push(['glow', s * (ROAD + 1.6), 1.8, z - 2.5, PALE, 5]); }
    if (core) { hero(place, pile, 'reactor_core', s, -28); lights.push(['glow', s * (ROAD + 5), 4.4, -28, PALE, 13]); }
    for (let i = 0; i < 4; i++) {                                      // storage tanks, two thirds swallowed
      const z = -8 - i * 14, x = s * (ROAD + 9); if (core && Math.abs(z + 28) < 8) continue;
      pile.drum('steel', x, 0, z, 2.2, 5.4, [0.62, 0.62, 0.6], [0.8, 0.8, 0.78]);
      for (let k = 0; k < 3; k++) hose(pile, [[x + s * 2, 6 - k, z + 1], [x - s * 1.6, 5.4 - k * 1.2, z + 2], [x - s * 2.6, 3.2 - k * 0.5, z], [x - s * 1.7, 1.6, z - 2], [x - s * 3, 0.2, z - 2.6]], 0.2 + rnd() * 0.12, undefined, 7);
    }
    spine(pile, [[s * (ROAD + 11.6), 6.2, 0.4], [s * (ROAD + 11.2), 6.8, FAR * 0.33], [s * (ROAD + 11.6), 5.9, FAR * 0.66], [s * (ROAD + 11.6), 6.2, FAR - 0.4]], 0.5, new Vector3(-s, 0.4, 0).normalize());
  }
  litter(pile, rnd, 5, 9);
}

export function gateBlock({ rnd, pile, lights, place, nth }, look) {
  ground(pile, 'resin', 'resin', 9);
  walls(pile, rnd, 'bio_skin', 6.5, 9);
  for (const s of SIDES) {
    overrun(pile, rnd, lights, s, s * (ROAD + 5.6), -2, FAR + 2, 9, 0.55);
    for (let i = 0; i < 4; i++) place('bio_mound', s * (ROAD + 1.8 + rnd()), -6 - i * 13 - rnd() * 5, 1 + rnd() * 0.5, rnd() * 6.28);
  }
  if (nth !== 1) { hero(place, pile, 'hive_gate', 1, -28); for (const s of SIDES) lights.push(['glow', s * (ROAD + 1), 4, -27, PALE, 8]); }
}

export function shellBlock({ rnd, pile, lights, place, nth }, look) {
  ground(pile, 'shell', 'shell', 9);
  walls(pile, rnd, 'bio_skin', 17, 8);
  for (const s of SIDES) {
    for (let i = 0; i < 4; i++) hero(place, pile, 'shell_spikes', s, -6 - i * 14 - rnd() * 4, rnd() * 6);
    for (let i = 0; i < 16; i++) {                                     // a thicket of bone behind them
      const h = 4 + rnd() * 8;
      pile.horn('bone', s * (ROAD + 7 + rnd() * 9), -rnd() * BLOCK, h, 0.22 + h * 0.045, s * (rnd() - 0.75) * 4, (rnd() - 0.5) * 4, BONE_DARK, BONE);
    }
    for (let i = 0; i < 3; i++) { const z = -10 - i * 17, x = s * (ROAD + 6.4);   // sinews strung between posts
      for (const d of [0, 1]) pile.horn('bone', x + s * d * 4, z - d * 5, 6.5, 0.4, 0, 0.6 - d, BONE_DARK, BONE);
      for (let k = 0; k < 7; k++) tendon(pile, [[x, 1 + k * 0.75, z], [x + s * 2, 0.5 + k * 0.75, z - 2.5], [x + s * 4, 1 + k * 0.75, z - 5]], 0.06); }
    lights.push(['glow', s * (ROAD + 5), 1, -12 - rnd() * 30, PALE, 9]);
  }
  litter(pile, rnd, 5, 12);
}

export function broodBlock({ rnd, pile, lights, place, nth }, look) {
  ground(pile, 'brood', 'brood', 8);
  walls(pile, rnd, 'brood', 7, 8.5, [0.95, 0.88, 0.88]);
  for (const s of SIDES) {
    for (let i = 0; i < 9; i++) { const z = -3 - i * 6 - rnd() * 2; hero(place, pile, 'egg_cluster', s, z, rnd() * 6); if (i % 3 === 0) lights.push(['glow', s * (ROAD + 2.2), 1.4, z, '#ffc7a0', 5]); }
    overrun(pile, rnd, lights, s, s * (ROAD + 6.2), -2, FAR + 2, 8, 0.4);
  }
}

export function queenBlock({ rnd, pile, lights, place, nth }, look) {
  ground(pile, 'queen', 'queen', 10);
  walls(pile, rnd, 'bio_skin', 14, 11);
  ribcage(pile, rnd, -6, 5, 3.4);
  for (const s of SIDES) {
    if ((nth + (s > 0 ? 1 : 0)) % 2 === 0) { hero(place, pile, 'queen_heart', s, -38); lights.push(['glow', s * (ROAD + 6), 6, -36, PALE, 15]); }
    else for (let i = 0; i < 5; i++) hero(place, pile, 'egg_cluster', s, -28 - i * 5.4, rnd() * 6);
    spine(pile, [[s * (ROAD + 13), 9, 0.4], [s * (ROAD + 12), 10, FAR * 0.33], [s * (ROAD + 12.6), 8.4, FAR * 0.66], [s * (ROAD + 13), 9, FAR - 0.4]], 0.75, new Vector3(-s, 0.3, 0).normalize());
    lights.push(['glow', s * (ROAD + 3), 0.6, -14, PALE, 9]);
  }
  litter(pile, rnd, 7, 11);
}
