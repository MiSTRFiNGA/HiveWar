// City blocks (levels 2 to 4): a side street, then a row of buildings each side. Metres; the block runs from z = 0 to -BLOCK.
import { rgb } from './shapes.js';
import { hero } from './heroes.js';
import { overrun, ribcage } from './biomech.js';
import { ROAD, WALK, BLOCK, CROSS } from './size.js';

const TILE = 9.6, FLOOR = 3.2, SHOP_H = 4.6;
const LAMPS = [-6, -24, -39];
const FRONTS = ['brick', 'office', 'stone', 'plaster'];
const ROOF_TINT = ['#5f5a53', '#4d5257', '#625a4e', '#5b605b'];
const NEON = ['#ff3d8b', '#35e0ff', '#ffb02e', '#8a5bff', '#4dff9a'];
const ROOT = rgb('#6d5a49'), ROOT_TIP = rgb('#8a7f5a');

// One building: its front (facing the street, on side s) at x, from z0 (near) back to z1.
export function building(pile, rnd, s, front, z0, z1, floors, deep, fronts = FRONTS, shops = 0.6) {
  const kind = fronts[Math.floor(rnd() * fronts.length)], tint = 0.86 + rnd() * 0.28, warm = rnd() * 0.08;
  const wall = [tint + warm, tint, tint - warm], low = wall.map(v => v * 0.55);
  const shop = rnd() < shops, base = shop ? SHOP_H : 0, top = base + floors * FLOOR, back = front + s * deep;
  const u0 = Math.floor(rnd() * 3) / 3, across = len => len / TILE, vTop = floors * FLOOR / TILE;
  // Windows stay whole: a wall is stretched to the nearest third of the picture.
  const wide = len => Math.max(1, Math.round(across(len) * 3)) / 3;
  const side = (a, b, len, dark) => {
    const k = wall.map(v => v * dark), lk = low.map(v => v * dark);
    pile.quad(kind, [a[0], base, a[1]], [b[0], base, b[1]], [b[0], top, b[1]], [a[0], top, a[1]], [u0, 0, u0 + wide(len), vTop], k, lk);
  };
  const L = z0 - z1, street = s < 0 ? [[front, z0], [front, z1]] : [[front, z1], [front, z0]];
  side(street[0], street[1], L, 1);
  const near = s < 0 ? [[back, z0], [front, z0]] : [[front, z0], [back, z0]];
  side(near[0], near[1], deep, 0.92);
  const far = s < 0 ? [[front, z1], [back, z1]] : [[back, z1], [front, z1]];
  side(far[0], far[1], deep, 0.7);
  if (shop) {
    const n = Math.max(1, Math.round(L / (SHOP_H * 2)));
    pile.quad('shops', [street[0][0], 0, street[0][1]], [street[1][0], 0, street[1][1]], [street[1][0], base, street[1][1]], [street[0][0], base, street[0][1]], [0, 0, n, 1], [1, 1, 1], [0.6, 0.6, 0.6]);
    for (const [a, b] of [near, far]) pile.quad('shops', [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], base, b[1]], [a[0], base, a[1]], [0, 0, Math.max(1, Math.round(deep / (SHOP_H * 2))), 1], [0.9, 0.9, 0.9], [0.55, 0.55, 0.55]);
    pile.box('flat', (front + back) / 2, base - 0.12, (z0 + z1) / 2, deep + 0.5, 0.34, L + 0.5, rgb('#8d8478'));    // ledge
  }
  else {                                                              // a plain ground floor still has a plinth and a door
    pile.box('flat', (front + back) / 2, 0, (z0 + z1) / 2, deep + 0.24, 0.7, L + 0.24, rgb('#6f675d'));
    pile.box('flat', front - s * 0.02, 0, (z0 + z1) / 2, 0.16, 2.5, 1.5, rgb('#3b2f28'));
  }
  // Roof: gravel, a raised rim, and the clutter you see from above.
  const cx = (front + back) / 2, cz = (z0 + z1) / 2, rim = 0.42, rimH = 0.75, trim = rgb(ROOF_TINT[Math.max(0, FRONTS.indexOf(kind))]);
  pile.flat('roof', Math.min(front, back), Math.max(front, back), z0, z1, top, 7, [1, 1, 1]);
  pile.box('flat', front - s * -rim / 2 + 0, top - 0.25, cz, rim, rimH, L + 0.3, trim);
  pile.box('flat', back - s * rim / 2, top - 0.25, cz, rim, rimH, L + 0.3, trim);
  pile.box('flat', cx, top - 0.25, z0 - rim / 2 + 0.15, deep, rimH, rim, trim);
  pile.box('flat', cx, top - 0.25, z1 + rim / 2 - 0.15, deep, rimH, rim, trim);
  const units = 2 + Math.floor(rnd() * 5);
  for (let i = 0; i < units; i++) {
    const w = 1 + rnd() * 1.6, d = 1 + rnd() * 1.4, h = 0.7 + rnd() * 0.8;
    const x = front + s * (1.8 + rnd() * (deep - 4)), z = z0 - 1.8 - rnd() * (L - 3.6);
    pile.box('flat', x, top, z, w, h, d, rgb(rnd() < 0.5 ? '#7c858c' : '#a39b8c'), rgb('#4b4f52'));
    pile.box('flat', x, top + h, z, w * 0.6, 0.12, d * 0.6, rgb('#3a4046'));
  }
  if (rnd() < 0.5) pile.box('flat', front + s * (deep * 0.6), top, z1 + 2.4, 3, 2.4, 3, rgb('#a0907c'), rgb('#6d6255'));    // stair head
  if (rnd() < 0.3) {                                                  // water tank on legs
    const x = front + s * 3, z = z0 - 3;
    for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) pile.box('flat', x + i * 0.8, top, z + j * 0.8, 0.14, 1.5, 0.14, rgb('#4a3a30'));
    pile.box('flat', x, top + 1.5, z, 2.2, 2.1, 2.2, rgb('#8b5a3c'), rgb('#5b3a28'));
  }
}

function car(place, pile, x, z, along, colour, burnt, turn) {
  const real = burnt || z % 2 > -1 || !place.has('wreck_van') ? 'wreck_sedan' : 'wreck_van';
  if (place.has(real)) return place(real, x, z, real === 'wreck_van' ? 2.3 : 1.45, (along ? 0 : Math.PI / 2) + turn);
  const body = rgb(burnt ? '#3a302b' : colour), dark = rgb(burnt ? '#1b1715' : '#1d2126'), glass = rgb(burnt ? '#0e0c0b' : '#33434e');
  const box = (dx, y, dz, w, h, d, c, l) => along ? pile.box('flat', x + dx, y, z + dz, w, h, d, c, l) : pile.box('flat', x + dz, y, z + dx, d, h, w, c, l);
  box(0, 0.35, 0, 1.9, 0.62, 4.4, body, body.map(v => v * 0.6));
  box(0, 0.97, 0.25, 1.62, 0.5, 2.2, glass);
  box(0, 1.47, 0.25, 1.56, 0.1, 1.95, body);
  for (const i of [-1, 1]) for (const j of [-1, 1]) box(i * 0.88, 0, j * 1.35, 0.26, 0.68, 0.7, dark);
  box(0, 0.5, 2.2, 1.7, 0.2, 0.08, rgb('#d9d3c0'));
}

function lamp(place, pile, s, z) {
  if (place('street_lamp', s * (ROAD + 0.7), z, 5.2, s < 0 ? 0 : Math.PI)) return;
  const x = s * (ROAD + 0.7), c = rgb('#4b5258');
  pile.box('flat', x, 0.15, z, 0.34, 0.5, 0.34, c);
  pile.box('flat', x, 0.5, z, 0.16, 5.6, 0.16, c);
  pile.box('flat', x - s * 0.9, 6.0, z, 1.9, 0.12, 0.14, c);
  pile.box('lamp', x - s * 1.8, 5.88, z, 0.6, 0.12, 0.3, [1, 1, 1]);
}

// Glowing sign panels on a shop front: one tall blade sticking out, one flat board.
function neon(pile, rnd, lights, s, front, z0, z1, floors) {
  const c = NEON[Math.floor(rnd() * NEON.length)], d = NEON[Math.floor(rnd() * NEON.length)], top = SHOP_H + floors * FLOOR, z = z0 - 2 - rnd() * 3;
  pile.box('flat', front - s * 0.9, SHOP_H + 0.4, z, 1.5, Math.min(5.5, top - SHOP_H - 0.6), 0.3, rgb('#1a1d24'));
  for (let y = SHOP_H + 0.7; y < Math.min(SHOP_H + 5.4, top - 0.8); y += 1.05) pile.box('glow', front - s * 0.9, y, z, 1.2, 0.72, 0.38, rgb(c));
  const mid = (z0 + z1) / 2 - 1.5;
  pile.box('flat', front - s * 0.12, SHOP_H + 0.5, mid, 0.22, 1.5, 5, rgb('#1a1d24'));
  pile.box('glow', front - s * 0.2, SHOP_H + 0.68, mid, 0.2, 0.16, 4.6, rgb(d)); pile.box('glow', front - s * 0.2, SHOP_H + 1.66, mid, 0.2, 0.16, 4.6, rgb(d));
  pile.box('glow', front - s * 0.2, SHOP_H + 1.05, mid, 0.2, 0.36, 3.2, rgb(c));
  lights.push(['glow', front - s * 1.4, SHOP_H + 2, z, c, 6], ['glow', front - s * 2.4, 0.4, mid, d, 7]);
}

// The hive growing through the city: roots down the walls and over the pavement, with sap drops that glow.
export function roots(pile, rnd, lights, s, front, z0, z1, high, much) {
  const n = Math.round(4 + much * 8);
  for (let i = 0; i < n; i++) {
    const z = z0 - 1 - rnd() * (z0 - z1 - 2), h = high * (0.6 + rnd() * 0.5) + 3, r = 0.1 + rnd() * rnd() * 0.42 * (0.5 + much), w = (rnd() - 0.5) * 6, out = 0.8 + rnd() * (WALK - 0.8);
    pile.tube('flat', [[front + s * 1.5, h + 0.4, z + w * 0.6, r * 0.5], [front - s * 0.1, h, z + w * 0.5, r * 0.8], [front - s * 0.3, h * 0.72, z + w * 0.15, r], [front - s * 0.34, h * 0.45, z + w * 0.45, r], [front - s * 0.3, h * 0.2, z - w * 0.1, r * 1.15], [front - s * 0.7, 0.35, z, r * 1.2], [front - s * out * 0.7, 0.22, z + w * 0.35, r * 0.8], [front - s * out, 0.12, z + w * 0.2, r * 0.3]], ROOT, ROOT_TIP, 6);
    if (rnd() < 0.5 + much * 0.3) { const y = h * (0.3 + rnd() * 0.4); pile.egg('glow', front - s * 0.45, y, z + w * 0.4, 0.24, 0.36, 0.24, rgb('#5fbf2a'), rgb('#b9ff6a')); if (i % 2) lights.push(['glow', front - s * 0.9, y, z, '#7dff3a', 3.4]); }
  }
}

export function cityBlock({ rnd, pile, lights, place, nth }, look) {
  const near = 0, corner = -CROSS, far = -BLOCK;                      // z: side street first, then the row of buildings
  pile.flat('asphalt', -ROAD, ROAD, near, far, 0, 8, [1, 1, 1]);
  for (const s of [-1, 1]) {
    const a = s * ROAD, b = s * (ROAD + WALK), far2 = s * 60, lohi = (p, q) => [Math.min(p, q), Math.max(p, q)];
    pile.flat('asphalt', ...lohi(a, far2), near, corner, 0, 8, [0.95, 0.95, 0.95]);
    pile.flat('paving', ...lohi(a, far2), corner, far, 0.16, 4.8, [1, 1, 1]);
    const kerb = rgb(look.bio ? '#66645f' : '#a9a69d');
    pile.box('flat', a, 0, (corner + far) / 2, 0.3, 0.19, corner - far, kerb);
    pile.box('flat', (a + far2) / 2, 0, corner, Math.abs(far2 - a), 0.19, 0.3, kerb);
    pile.box('flat', (a + far2) / 2, 0, far, Math.abs(far2 - a), 0.19, 0.3, kerb);
    // Buildings: two or three to a side, and a taller row behind them so the city goes on.
    let z = corner - 1.6;
    const cuts = rnd() < 0.5 ? [0.5] : [0.34, 0.68], ends = [...cuts, 1], room = z - (far + 1.2);
    let done = 0;
    for (const e of ends) {
      const len = (e - done) * room;
      const floors = 1 + Math.floor(rnd() * 3) + (look.tall || 0), end = z - len + (rnd() < 0.35 ? 2.6 : 0.05);
      building(pile, rnd, s, b, z, end, floors, 11 + rnd() * 4, look.fronts);
      if (look.neon) neon(pile, rnd, lights, s, b, z, end, floors);
      if (look.roots) roots(pile, rnd, lights, s, b, z, end, floors * FLOOR, look.roots);
      if (look.bio) overrun(pile, rnd, lights, s, b, z, end, floors * FLOOR + 1, look.bio);
      z -= len; done = e;
    }
    building(pile, rnd, s, s * (ROAD + WALK + 19), corner - 2, corner - 21, 3 + Math.floor(rnd() * 3), 14);
    building(pile, rnd, s, s * (ROAD + WALK + 19), corner - 23, far + 2, 3 + Math.floor(rnd() * 3), 14);
    for (const dz of LAMPS) { lamp(place, pile, s, corner + dz); lights.push(['lamp', s * (ROAD + (place.has('street_lamp') ? 0.7 : -1.1)), place.has('street_lamp') ? 4.9 : 5.7, corner + dz]); }
    // Wrecks at the kerb and in the side street.
    const paint = ['#c9932b', '#7d2f2a', '#3c5d78', '#7f8a86', '#41583f'];
    if (rnd() < 0.8) {
      const zc = corner - 6 - rnd() * 26, burnt = rnd() < 0.6;
      car(place, pile, s * (ROAD - 0.6), zc, true, paint[Math.floor(rnd() * 5)], burnt, (rnd() - 0.5) * 0.7);
      if (burnt) lights.push(['fire', s * (ROAD - 0.6), 1.2, zc]);
    }
    car(place, pile, s * (ROAD + 6 + rnd() * 6), -3 - rnd() * 6, false, paint[Math.floor(rnd() * 5)], rnd() < 0.4, (rnd() - 0.5) * 0.9);
    if (look.bio) {
      for (let i = 0; i < 2; i++) place('bio_climber', s * (ROAD + WALK - 0.9), corner - 5 - i * 21 - rnd() * 9, 6 + rnd() * 2.5, rnd() * 6.28);
      for (let i = 0; i < 3; i++) place('bio_mound', s * (ROAD + 1.2 + rnd() * 1.6), corner - 2 - i * 14 - rnd() * 8, 1 + rnd() * 0.6, rnd() * 6.28);
    }
    place('hydrant', s * (ROAD + 0.8), corner - 10 - rnd() * 4, 0.85, rnd() * 6);
    for (let i = 0; i < 7; i++) { const can = rnd() < 0.3; place(can ? 'trashcan' : 'trashbag', b - s * (0.5 + rnd() * 0.6), corner - 3 - rnd() * 38, can ? 0.95 : 0.5 + rnd() * 0.25, rnd() * 6.28); }
    if (rnd() < 0.45) lights.push(['fire', b - s * 1.1, 0.4, corner - 4 - rnd() * 30]);
    const pick = look.bio ? ['trashbag', 'sofa', 'trashcan', 'television', 'trashbag', 'rubble'] : ['rubble', 'boxes', 'drum', 'barrier', 'boxes', 'drum'];
    const size = { rubble: 1.3, boxes: 1.3, drum: 1.2, barrier: 1.2, sofa: 0.9, television: 0.6, trashbag: 0.7, trashcan: 0.95 };
    for (let i = 0; i < 6; i++) { const n = pick[Math.floor(rnd() * pick.length)]; place(n, a + s * (1.5 + rnd() * 1.4), corner - 3 - i * 6.5 - rnd() * 3, size[n], rnd() * 6.28); }
    if (look.bio) place('wreck_sedan', s * (ROAD + 2.6), -CROSS / 2, 1.45, 0.5 + rnd() * 0.7);
    else place('barrier', s * (ROAD + 3.2), -CROSS / 2, 1.3, Math.PI / 2 + rnd() * 0.4);
    if (look.van && nth === 0 && s > 0) { place('icecream', ROAD + 1.4, corner - 17, 3.9, 2.5, 0.3); lights.push(['smoke', ROAD + 1.2, 2.6, corner - 15.5]); }
    if (look.hero && (nth + (s > 0 ? 1 : 0)) % 2 === 0) hero(place, pile, look.hero, s, corner - 25);
  }
  if (look.bio && nth !== 2) ribcage(pile, rnd, corner - 14 - nth * 9);
  // Road paint: double centre line, edge lines, zebra crossings and stop lines either side of the junction.
  const white = look.bio ? [0.4, 0.4, 0.37] : [0.86, 0.85, 0.8], y = 0.02;
  const stripe = (x, w, z0, z1) => pile.flat('paint', x - w / 2, x + w / 2, z0, z1, y, 3, white);
  for (const x of [-0.16, 0.16]) stripe(x, 0.13, corner - 4.6, far);
  for (const s of [-1, 1]) {
    stripe(s * (ROAD - 1.9), 0.14, corner - 4.6, far);
    for (let z = corner - 6; z > far + 4; z -= 6) stripe(s * 3.3, 0.13, z, z - 2.6);
  }
  for (const z of [corner - 0.6, 3.4 - 0.0]) for (let x = -ROAD + 0.7; x < ROAD; x += 1.05) stripe(x, 0.52, z, z - 2.8);
  for (const s of [-1, 1]) stripe(s * ROAD / 2, ROAD - 0.6, corner - 4.2, corner - 4.6);
}
