// Everything that is not a street of houses: the outpost (level 1), the factory and reactor (5, 6) and the hive itself (7 to 10).
import { rgb } from './shapes.js';
import { hero } from './heroes.js';
import { building, roots } from './blocks_city.js';
import { ROAD, BLOCK } from './size.js';

const FAR = -BLOCK, WHITE = [1, 1, 1], SIDES = [-1, 1];
const STEEL = rgb('#59636b'), DARK = rgb('#2f363b'), RUST = rgb('#87563a'), YELLOW = rgb('#d6a226');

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
  lane(pile, [0.86, 0.8, 0.5]);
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
  lane(pile, [0.9, 0.68, 0.16]);
  for (const s of SIDES) {
    pile.box('flat', s * (ROAD + 0.2), 0, FAR / 2, 0.4, 0.34, BLOCK, YELLOW, rgb('#6b4d12'));
    const shed = (z0, z1, floors) => {
      const front = s * (ROAD + 6.4), top = floors * 3.2, mid = (z0 + z1) / 2;
      building(pile, rnd, s, front, z0, z1, floors, 13, ['factory'], 0);
      for (let i = 0; i < 3; i++) { const a = z0 - i * (z0 - z1) / 3, b = z0 - (i + 1) * (z0 - z1) / 3, x0 = front, x1 = front + s * 13;                // saw-tooth roof lights
        pile.quad('glow', [Math.min(x0, x1), top + 0.4, a - 0.3], [Math.max(x0, x1), top + 0.4, a - 0.3], [Math.max(x0, x1), top + 1.9, a - 0.9], [Math.min(x0, x1), top + 1.9, a - 0.9], [0, 0, 1, 1], rgb('#2f7a5a'));
        pile.quad('flat', [Math.min(x0, x1), top + 1.9, a - 0.9], [Math.max(x0, x1), top + 1.9, a - 0.9], [Math.max(x0, x1), top + 0.3, b], [Math.min(x0, x1), top + 0.3, b], [0, 0, 1, 1], RUST); }
      if (look.roots) roots(pile, rnd, lights, s, front, z0, z1, top, look.roots);
    };
    shed(-1, -23, 2); shed(-36, FAR + 1, 2 + (nth % 2));
    // Chimney, tanks and pipes in the yard between.
    pile.tube('flat', [[s * (ROAD + 14), 0, -29.5, 1.7], [s * (ROAD + 14), 13, -29.5, 1.1]], rgb('#8b5a45'), rgb('#5d4034'), 12); pile.box('flat', s * (ROAD + 14), 10.6, -29.5, 2.8, 0.5, 2.8, rgb('#c9c2b0'));
    lights.push(['smoke', s * (ROAD + 14), 13, -29.5]);
    for (const [dx, dz] of [[6.2, -27], [6.2, -32.4]]) { pile.drum('flat', s * (ROAD + dx), 0, dz, 2.1, 4.2, rgb('#7c8a86'), rgb('#a3b0aa')); pile.box('flat', s * (ROAD + dx - 2.1), 1.9, dz, 0.1, 0.5, 2, rgb('#c4531f')); }
    pipe(pile, s * (ROAD + 3.4), 3.1, 0.32, RUST); pipe(pile, s * (ROAD + 4.2), 3.1, 0.22, rgb('#5f8a7c'));
    for (let z = -4; z > FAR; z -= 9) pile.box('flat', s * (ROAD + 3.8), 0, z, 1.5, 3, 0.24, STEEL, DARK);
    if ((nth + (s > 0 ? 1 : 0)) % 2 === 0) hero(place, pile, 'factory_arm', s, -10);
    for (let i = 0; i < 4; i++) place(['drum', 'boxes', 'drum', 'barrier'][i], s * (ROAD + 1.6 + rnd()), -5 - i * 13 - rnd() * 5, 1.3, rnd() * 6.28);
    for (const z of [-14, -44]) { pile.box('flat', s * (ROAD + 1), 0, z, 0.18, 5.4, 0.18, STEEL); pile.box('glow', s * (ROAD + 0.8), 5.2, z, 0.6, 0.3, 0.6, rgb('#ffb050')); lights.push(['lamp', s * (ROAD + 0.6), 5.2, z]); }
  }
}

export function reactorBlock({ rnd, pile, lights, place, nth }, look) {
  floor(pile, 'steel', 'steel', 8);
  for (const s of SIDES) {
    pile.box('glow', s * (ROAD - 0.2), 0, FAR / 2, 0.16, 0.12, BLOCK, rgb('#4dff5a'));
    // A channel of glowing coolant, then vats and pods, then the pipe wall.
    pile.flat('glow', Math.min(s * (ROAD + 0.4), s * (ROAD + 1.6)), Math.max(s * (ROAD + 0.4), s * (ROAD + 1.6)), 0, FAR, 0.08, 3, rgb('#2fae3e'));
    for (let z = -5; z > FAR; z -= 8) { pile.box('flat', s * (ROAD + 1), 0, z, 1.7, 0.2, 1.2, STEEL); hero(place, pile, 'pod', s, z - 3 - rnd(), rnd() * 2); lights.push(['glow', s * (ROAD + 3), 2, z - 3, '#4dff5a', 5]); }
    if ((nth + (s > 0 ? 1 : 0)) % 2 === 0) { hero(place, pile, 'reactor_core', s, -28); lights.push(['glow', s * (ROAD + 6.5), 4.4, -28, '#5dff6a', 15]); }
    for (let i = 0; i < 4; i++) { const z = -8 - i * 14, x = s * (ROAD + 9); if (Math.abs(z + 28) < 7 && (nth + (s > 0 ? 1 : 0)) % 2 === 0) continue;
      pile.drum('flat', x, 0, z, 2.3, 5.6, STEEL, rgb('#7f8c90')); pile.drum('glow', x, 1.2, z, 2.36, 0.5, rgb('#58ff62')); pile.drum('glow', x, 3.4, z, 2.36, 0.3, rgb('#58ff62')); }
    pile.quad('comb', ...(s < 0 ? [[s * (ROAD + 13), 0, 0], [s * (ROAD + 13), 0, FAR]] : [[s * (ROAD + 13), 0, FAR], [s * (ROAD + 13), 0, 0]]), ...(s < 0 ? [[s * (ROAD + 13), 11, FAR], [s * (ROAD + 13), 11, 0]] : [[s * (ROAD + 13), 11, 0], [s * (ROAD + 13), 11, FAR]]), [0, 0, 7, 1.4], WHITE, [0.4, 0.4, 0.4]);
    for (const y of [2.5, 4.4, 7]) pipe(pile, s * (ROAD + 12.4), y, 0.42, y === 4.4 ? rgb('#3f7a58') : STEEL);
    pile.flat('steel', Math.min(s * (ROAD + 13), s * 60), Math.max(s * (ROAD + 13), s * 60), 0, FAR, 11, 8, [0.45, 0.5, 0.45]);
  }
}

// Low, lumpy hive wall along both sides: a row of rounded heaps with a skin of `mat`.
function heaps(pile, rnd, mat, out, high, shade, tip) {
  for (const s of SIDES) for (let z = 0; z > FAR; z -= 5.6) {
    const h = high * (0.7 + rnd() * 0.6);
    pile.egg(mat, s * (ROAD + out + rnd() * 1.6), 0, z - rnd() * 2, 4.4, h, 4.6, shade, tip, 10); pile.egg(mat, s * (ROAD + out + 6 + rnd() * 2), 0, z - 2, 6, h * 1.7, 5.4, shade, tip, 10);
  }
}
function honeyEdge(pile, rnd, color) { for (const s of SIDES) for (let z = -1; z > FAR; z -= 2.6) pile.egg('glow', s * (ROAD + 0.2 + rnd() * 0.5), 0.06, z - rnd(), 0.2 + rnd() * 0.22, 0.16, 0.2 + rnd() * 0.3, color, color, 6); }

export function gateBlock({ rnd, pile, lights, place, nth }, look) {
  floor(pile, 'resin', 'resin', 10);
  honeyEdge(pile, rnd, rgb('#9dff3a'));
  for (const s of SIDES) {
    const x = s * (ROAD + 6);
    pile.quad('comb', ...(s < 0 ? [[x, 0, 0], [x, 0, FAR]] : [[x, 0, FAR], [x, 0, 0]]), ...(s < 0 ? [[x + s * 2, 8, FAR], [x + s * 2, 8, 0]] : [[x + s * 2, 8, 0], [x + s * 2, 8, FAR]]), [0, 0, 7, 1], WHITE, [0.45, 0.5, 0.45]);
    pile.flat('resin', Math.min(x + s * 2, s * 60), Math.max(x + s * 2, s * 60), 0, FAR, 8, 10, [0.7, 0.75, 0.7]);
    for (let z = -3; z > FAR; z -= 7) { const big = rnd(); pile.horn('flat', s * (ROAD + 5), z, 9 + big * 3, 0.8, -s * (1.4 + big), 0, rgb('#4b5a48'), rgb('#cfd8a8')); if (big > 0.4) { pile.egg('glow', s * (ROAD + 4.6), 2.6, z - 3, 0.5, 0.8, 0.5, rgb('#7dff4a')); lights.push(['glow', s * (ROAD + 4), 2.6, z - 3, '#6dff4a', 5]); } }
    hero(place, pile, 'hive_gate', s, -28);
    lights.push(['glow', s * (ROAD + 0.8), 5, -26, '#6dff4a', 8]);
  }
}

export function shellBlock({ rnd, pile, lights, place, nth }, look) {
  floor(pile, 'shell', 'shell', 8);
  honeyEdge(pile, rnd, rgb('#5fe8c0'));
  for (const s of SIDES) {
    for (let i = 0; i < 4; i++) hero(place, pile, 'shell_spikes', s, -6 - i * 14 - rnd() * 4, rnd() * 3);
    for (let i = 0; i < 9; i++) { const x = s * (ROAD + 7 + rnd() * 14), h = 5 + rnd() * 9; pile.horn('shell', x, -rnd() * BLOCK, h, 0.7 + h * 0.07, s * (rnd() - 0.7) * 4, (rnd() - 0.5) * 4, WHITE, rgb('#9fc4b0')); }
    // Webs strung between tall posts.
    for (let i = 0; i < 2; i++) { const z = -12 - i * 27, x = s * (ROAD + 6), h = 6.5;
      pile.horn('flat', x, z, h, 0.5, 0, 0.6, rgb('#1f3338'), rgb('#8fb8a8')); pile.horn('flat', x + s * 4, z - 5, h, 0.5, 0, -0.6, rgb('#1f3338'), rgb('#8fb8a8'));
      for (let k = 0; k < 9; k++) pile.tube('flat', [[x, 1 + k * 0.6, z, 0.03], [x + s * 2, 0.5 + k * 0.6, z - 2.5, 0.03], [x + s * 4, 1 + k * 0.6, z - 5, 0.03]], rgb('#b9cdc8'), rgb('#b9cdc8'), 3); }
    if (rnd() < 0.8) { const z = -8 - rnd() * 40; for (let i = 0; i < 6; i++) pile.egg('glow', s * (ROAD + 4 + Math.cos(i * 2.4) * 1.5), 0.04, z - 2.5 + Math.sin(i * 2.4) * 1.9, 1.1 + rnd() * 0.8, 0.07, 0.9 + rnd() * 0.7, rgb('#1f7a4a'), rgb('#37b070'), 10); lights.push(['glow', s * (ROAD + 4), 0.6, z - 2.5, '#4dffa0', 9]); }
  }
}

export function broodBlock({ rnd, pile, lights, place, nth }, look) {
  floor(pile, 'brood', 'brood', 10);
  heaps(pile, rnd, 'brood', 7, 4.6, [0.95, 0.85, 0.9], [0.6, 0.5, 0.6]);
  for (const s of SIDES) {
    for (let i = 0; i < 9; i++) hero(place, pile, 'egg_cluster', s, -3 - i * 6 - rnd() * 2, rnd() * 6);
    for (let i = 0; i < 16; i++) { const z = -rnd() * BLOCK, x = s * (ROAD + 6 + rnd() * 4), y = 2.6 + rnd() * 2.4; pile.egg('flat', x, y, z, 0.6, 0.9, 0.6, rgb('#a08e78'), rgb('#efe2c4')); }
    for (let i = 0; i < 7; i++) { const z = -4 - i * 8 - rnd() * 3, x = s * (ROAD + 4.2 + rnd()); const end = 1.2 + rnd(); pile.tube('glow', [[x + s * 2.4, 4.4, z, 0.3], [x + s * 1.3, 3.6, z, 0.17], [x + s * 0.9, end + 0.5, z, 0.07], [x + s * 0.9, end, z, 0.16]], rgb('#3f8f1f'), rgb('#9be04a'), 6); if (i % 2) lights.push(['glow', x, 2.4, z, '#7dff3a', 6]); }
  }
  for (let i = 0; i < 3; i++) lights.push(['glow', (rnd() - 0.5) * 24, 0.4, -rnd() * BLOCK, '#ff7ad0', 7]);
}

export function queenBlock({ rnd, pile, lights, place, nth }, look) {
  floor(pile, 'queen', 'queen', 10);
  honeyEdge(pile, rnd, rgb('#38f0ff'));
  for (const s of SIDES) {
    // Giant ribs of old horn leaning in over the edges, never over the squad.
    for (let z = -4; z > FAR; z -= 13) { pile.horn('flat', s * (ROAD + 5), z, 15, 1.35, -s * 4.2, 1.5, rgb('#3b4644'), rgb('#a9b8a8')); pile.egg('flat', s * (ROAD + 5), 0, z, 2.2, 1.2, 2.2, rgb('#2f3a3a')); }
    if ((nth + (s > 0 ? 1 : 0)) % 2 === 0) { hero(place, pile, 'queen_heart', s, -30); lights.push(['glow', s * (ROAD + 7), 6, -27, '#38f0ff', 16]); }
    else { roots(pile, rnd, [], s, s * (ROAD + 9), -16, -44, 7, 0.9); for (let i = 0; i < 3; i++) { hero(place, pile, 'egg_cluster', s, -20 - i * 8, rnd() * 6); } }
    for (let i = 0; i < 8; i++) { const x = s * (ROAD + 2 + rnd() * 9), z = -rnd() * BLOCK; pile.egg('queen', x, 0, z, 1 + rnd() * 1.6, 0.6 + rnd(), 1 + rnd() * 1.4, WHITE, [0.6, 0.6, 0.6], 6); }
    lights.push(['glow', s * (ROAD + 3), 0.6, -10 - rnd() * 8, '#38f0ff', 9], ['glow', s * (ROAD + 3), 0.6, -44 - rnd() * 8, '#38f0ff', 9]);
  }
}
