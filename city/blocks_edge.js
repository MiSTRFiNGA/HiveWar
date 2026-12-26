// The outpost at the edge of the city (level 1) and the factory yard (level 5).
import { rgb } from './shapes.js';
import { hero } from './heroes.js';
import { building } from './blocks_city.js';
import { overrun } from './biomech.js';
import { ROAD, BLOCK } from './size.js';

const FAR = -BLOCK, WHITE = [1, 1, 1], SIDES = [-1, 1];
const STEEL = rgb('#59636b'), DARK = rgb('#2f363b'), RUST = rgb('#453229'), YELLOW = rgb('#6e5a2a');

function floor(pile, road, side, size = 9) {
  pile.flat(road, -ROAD, ROAD, 0, FAR, 0, size, WHITE);
  for (const s of SIDES) pile.flat(side, Math.min(s * ROAD, s * 60), Math.max(s * ROAD, s * 60), 0, FAR, 0.05, size, [0.8, 0.8, 0.8]);
}
function lane(pile, color, mat = 'paint') {                          // edge lines and a broken middle line
  for (const s of SIDES) pile.flat(mat, s * (ROAD - 1.9) - 0.08, s * (ROAD - 1.9) + 0.08, 0, FAR, 0.025, 3, color);
  for (let z = 0; z > FAR; z -= 7) pile.flat(mat, -0.09, 0.09, z, z - 3, 0.025, 3, color);
}
function pipe(pile, x, y, r, color) { pile.tube('flat', [[x, y, 0, r], [x, y, FAR, r]], color, color, 8); }

export function outpostBlock({ rnd, pile, lights, place, nth }, look) {
  floor(pile, 'concrete', 'concrete', 9);
  lane(pile, [0.5, 0.47, 0.34]);
  for (let x = -ROAD + 0.8; x < ROAD; x += 1.5) pile.quad('paint', [x, 0.03, -3], [x + 0.7, 0.03, -3], [x + 1.4, 0.03, -4.6], [x + 0.7, 0.03, -4.6], [0, 0, 1, 1], YELLOW);
  for (const s of SIDES) {
    // Concrete barriers along the road, with gaps.
    for (let z = -2; z > FAR + 2; z -= 3.4) if (rnd() < 0.8) {
      const x = s * (ROAD + 0.4) + (rnd() - 0.5) * 0.4;
      pile.box('flat', x, 0, z, 0.8, 0.45, 3, rgb('#8d8f8a'), rgb('#5f615d')); pile.box('flat', x, 0.45, z, 0.42, 0.65, 3, rgb('#a5a7a0'));
      if (rnd() < 0.5) pile.box('flat', x - s * 0.22, 0.55, z, 0.04, 0.34, 2.4, YELLOW);
    }
    hero(place, pile, 'outpost_hut', s, s < 0 ? -15 : -39);
    // Floodlight mast.
    const mz = s < 0 ? -35 : -13, mx = s * (ROAD + 3);
    for (const d of [-0.5, 0.5]) pile.box('flat', mx, 0, mz + d, 0.16, 8.6, 0.16, STEEL);
    for (let y = 1; y < 8.4; y += 1.2) pile.box('flat', mx, y, mz, 0.1, 0.1, 1.1, STEEL);
    pile.box('flat', mx - s * 0.2, 8.4, mz, 0.5, 1.1, 3, DARK); for (const d of [-0.95, 0, 0.95]) pile.box('glow', mx - s * 0.48, 8.6, mz + d, 0.1, 0.72, 0.72, rgb('#fff3cf'));
    lights.push(['lamp', mx - s * 1.4, 8.6, mz]);
    // Sandbags and stores.
    const bz = s < 0 ? -25 : -25 - 24 * (nth % 2 ? 0 : 1);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) pile.egg('flat', s * (ROAD + 2.4), 0.24 + r * 0.38, bz + (i + r / 2) * 0.95, 0.38, 0.26, 0.56, rgb('#8a7a58'), rgb('#b09c74'), 6);
    for (let i = 0; i < 4; i++) place(['boxes', 'drum', 'rubble', 'barrier'][Math.floor(rnd() * 4)], s * (ROAD + 2 + rnd() * 2.4), -6 - i * 12 - rnd() * 4, 1.3, rnd() * 6.28);
    // Wire fence with leaning tops, then the first houses of the city behind it.
    const fx = s * (ROAD + 13.5);
    for (let z = 0; z > FAR; z -= 3.5) { pile.box('flat', fx, 0, z, 0.12, 3.2, 0.12, STEEL); pile.tube('flat', [[fx, 3.2, z, 0.05], [fx - s * 0.6, 3.8, z, 0.05]], STEEL, STEEL, 4); }
    for (const y of [0.5, 1.2, 1.9, 2.6, 3.2]) pile.box('flat', fx, y, FAR / 2, 0.05, 0.05, BLOCK, rgb('#7c868c'));
    building(pile, rnd, s, s * (ROAD + 18), -2, -25, 2 + Math.floor(rnd() * 2), 13, ['office', 'brick'], 0);
    building(pile, rnd, s, s * (ROAD + 18), -29, FAR + 2, 2 + Math.floor(rnd() * 3), 13, ['office', 'brick'], 0);
    if (rnd() < 0.6) lights.push(['fire', s * (ROAD + 4), 0.6, -20 - rnd() * 24]);
  }
}

export function factoryBlock({ rnd, pile, lights, place, nth }, look) {
  floor(pile, 'steel', 'steel', 8);
  lane(pile, [0.5, 0.4, 0.16]);
  for (const s of SIDES) {
    pile.box('flat', s * (ROAD + 0.2), 0, FAR / 2, 0.4, 0.34, BLOCK, YELLOW, rgb('#6b4d12'));
    const shed = (z0, z1, floors) => {
      const front = s * (ROAD + 6.4), top = floors * 3.2, mid = (z0 + z1) / 2;
      building(pile, rnd, s, front, z0, z1, floors, 13, ['factory'], 0);
      for (let i = 0; i < 3; i++) { const a = z0 - i * (z0 - z1) / 3, b = z0 - (i + 1) * (z0 - z1) / 3, x0 = front, x1 = front + s * 13;                // saw-tooth roof lights
        pile.quad('glow', [Math.min(x0, x1), top + 0.4, a - 0.3], [Math.max(x0, x1), top + 0.4, a - 0.3], [Math.max(x0, x1), top + 1.9, a - 0.9], [Math.min(x0, x1), top + 1.9, a - 0.9], [0, 0, 1, 1], rgb('#39474a'));
        pile.quad('flat', [Math.min(x0, x1), top + 1.9, a - 0.9], [Math.max(x0, x1), top + 1.9, a - 0.9], [Math.max(x0, x1), top + 0.3, b], [Math.min(x0, x1), top + 0.3, b], [0, 0, 1, 1], RUST); }
      if (look.bio) overrun(pile, rnd, lights, s, front, z0, z1, top + 1, look.bio);
    };
    shed(-1, -23, 2); shed(-36, FAR + 1, 2 + (nth % 2));
    // Chimney, tanks and pipes in the yard between.
    pile.tube('flat', [[s * (ROAD + 14), 0, -29.5, 1.7], [s * (ROAD + 14), 13, -29.5, 1.1]], rgb('#5f463b'), rgb('#3b2d27'), 12); pile.box('flat', s * (ROAD + 14), 10.6, -29.5, 2.8, 0.5, 2.8, rgb('#c9c2b0'));
    lights.push(['smoke', s * (ROAD + 14), 13, -29.5]);
    for (const [dx, dz] of [[6.2, -27], [6.2, -32.4]]) { pile.drum('flat', s * (ROAD + dx), 0, dz, 2.1, 4.2, rgb('#5d6462'), rgb('#7b817d')); pile.box('flat', s * (ROAD + dx - 2.1), 1.9, dz, 0.1, 0.5, 2, rgb('#6d3a22')); }
    pipe(pile, s * (ROAD + 3.4), 3.1, 0.32, RUST); pipe(pile, s * (ROAD + 4.2), 3.1, 0.22, rgb('#4b5654'));
    for (let z = -4; z > FAR; z -= 9) pile.box('flat', s * (ROAD + 3.8), 0, z, 1.5, 3, 0.24, STEEL, DARK);
    if ((nth + (s > 0 ? 1 : 0)) % 2 === 0) hero(place, pile, 'factory_arm', s, -10);
    for (let i = 0; i < 4; i++) place(['drum', 'boxes', 'drum', 'barrier'][i], s * (ROAD + 1.6 + rnd()), -5 - i * 13 - rnd() * 5, 1.3, rnd() * 6.28);
    for (const z of [-14, -44]) { pile.box('flat', s * (ROAD + 1), 0, z, 0.18, 5.4, 0.18, STEEL); pile.box('glow', s * (ROAD + 0.8), 5.2, z, 0.6, 0.3, 0.6, rgb('#ffb050')); lights.push(['lamp', s * (ROAD + 0.6), 5.2, z]); }
  }
}
