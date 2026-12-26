// The ruined city: three street blocks laid end to end that roll toward the camera and wrap round.
// Metres; the street runs along z (away from the camera is -z), y is up.
import * as THREE from 'three';

export const ROAD = 8.6, WALK = 3.6, BLOCK = 56, CROSS = 13;      // half road, pavement, block length, side street
const BLOCKS = 3, TILE = 9.6, FLOOR = 3.2, SHOP_H = 4.6;
const LAMPS = [-6, -24, -39];
const FRONTS = ['brick', 'office', 'stone', 'plaster'];
const ROOF_TINT = ['#b9b2a6', '#8d949c', '#c3b49b', '#9aa39a'];

function dice(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

// Collects quads per material, then makes one mesh of each.
class Pile {
  constructor() { this.sets = {}; }
  quad(mat, a, b, c, d, uv, shade = [1, 1, 1], low = shade) {        // a b bottom, c d top (a-d and b-c are the sides)
    const s = this.sets[mat] || (this.sets[mat] = { p: [], u: [], c: [], i: [] }), n = s.p.length / 3;
    s.p.push(...a, ...b, ...c, ...d);
    s.u.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]);
    s.c.push(...low, ...low, ...shade, ...shade);
    s.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  box(mat, x, y, z, w, h, d, shade, low = shade) {                   // centred on x, z; standing on y
    const l = x - w / 2, r = x + w / 2, f = z + d / 2, b = z - d / 2, t = y + h, uv = [0, 0, 1, 1];
    this.quad(mat, [l, y, f], [r, y, f], [r, t, f], [l, t, f], uv, shade, low);
    this.quad(mat, [r, y, b], [l, y, b], [l, t, b], [r, t, b], uv, shade, low);
    this.quad(mat, [r, y, f], [r, y, b], [r, t, b], [r, t, f], uv, shade, low);
    this.quad(mat, [l, y, b], [l, y, f], [l, t, f], [l, t, b], uv, shade, low);
    this.quad(mat, [l, t, f], [r, t, f], [r, t, b], [l, t, b], uv, shade);
  }
  flat(mat, x0, x1, z0, z1, y, size, shade) {                        // a floor from z0 (near) to z1 (far)
    this.quad(mat, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1],
      size ? [x0 / size, -z0 / size, x1 / size, -z1 / size] : [0, 0, 1, 1], shade);
  }
  meshes(materials) {
    return Object.entries(this.sets).map(([name, s]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(s.u, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(s.c, 3));
      g.setIndex(s.i);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, materials[name]);
      m.castShadow = !['asphalt', 'paving', 'paint'].includes(name);
      m.receiveShadow = true;
      return m;
    });
  }
}

const rgb = (hex, k = 1) => { const c = new THREE.Color(hex); return [c.r * k, c.g * k, c.b * k]; };

// One building: its front (facing the street, on side s) at x, from z0 (near) back to z1.
function building(pile, rnd, s, front, z0, z1, floors, deep) {
  const kind = FRONTS[Math.floor(rnd() * FRONTS.length)], tint = 0.86 + rnd() * 0.28, warm = rnd() * 0.08;
  const wall = [tint + warm, tint, tint - warm], low = wall.map(v => v * 0.55);
  const shop = rnd() < 0.6, base = shop ? SHOP_H : 0, top = base + floors * FLOOR, back = front + s * deep;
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
    pile.quad('flat', [near[0][0], 0, near[0][1]], [near[1][0], 0, near[1][1]], [near[1][0], base, near[1][1]], [near[0][0], base, near[0][1]], [0, 0, 1, 1], rgb('#6b6259'), rgb('#38332f'));
    pile.box('flat', (front + back) / 2, base - 0.12, (z0 + z1) / 2, deep + 0.5, 0.34, L + 0.5, rgb('#8d8478'));    // ledge
  }
  // Roof: gravel, a raised rim, and the clutter you see from above.
  const cx = (front + back) / 2, cz = (z0 + z1) / 2, rim = 0.42, rimH = 0.75, trim = rgb(ROOF_TINT[FRONTS.indexOf(kind)]);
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

function car(pile, x, z, along, colour, burnt) {
  const body = rgb(burnt ? '#3a302b' : colour), dark = rgb(burnt ? '#1b1715' : '#1d2126'), glass = rgb(burnt ? '#0e0c0b' : '#33434e');
  const box = (dx, y, dz, w, h, d, c, l) => along ? pile.box('flat', x + dx, y, z + dz, w, h, d, c, l) : pile.box('flat', x + dz, y, z + dx, d, h, w, c, l);
  box(0, 0.35, 0, 1.9, 0.62, 4.4, body, body.map(v => v * 0.6));
  box(0, 0.97, 0.25, 1.62, 0.5, 2.2, glass);
  box(0, 1.47, 0.25, 1.56, 0.1, 1.95, body);
  for (const i of [-1, 1]) for (const j of [-1, 1]) box(i * 0.88, 0, j * 1.35, 0.26, 0.68, 0.7, dark);
  box(0, 0.5, 2.2, 1.7, 0.2, 0.08, rgb('#d9d3c0'));
}

function lamp(pile, s, z) {
  const x = s * (ROAD + 0.7), c = rgb('#4b5258');
  pile.box('flat', x, 0.15, z, 0.34, 0.5, 0.34, c);
  pile.box('flat', x, 0.5, z, 0.16, 5.6, 0.16, c);
  pile.box('flat', x - s * 0.9, 6.0, z, 1.9, 0.12, 0.14, c);
  pile.box('lamp', x - s * 1.8, 5.88, z, 0.6, 0.12, 0.3, [1, 1, 1]);
}

function block(seed, materials, props) {
  const rnd = dice(seed), pile = new Pile(), g = new THREE.Group(), fires = [];
  const near = 0, corner = -CROSS, far = -BLOCK;                      // z: side street first, then the row of buildings
  pile.flat('asphalt', -ROAD, ROAD, near, far, 0, 8, [1, 1, 1]);
  for (const s of [-1, 1]) {
    const a = s * ROAD, b = s * (ROAD + WALK), far2 = s * 60, lohi = (p, q) => [Math.min(p, q), Math.max(p, q)];
    pile.flat('asphalt', ...lohi(a, far2), near, corner, 0, 8, [0.95, 0.95, 0.95]);
    pile.flat('paving', ...lohi(a, far2), corner, far, 0.16, 4.8, [1, 1, 1]);
    const kerb = rgb('#a9a69d');
    pile.box('flat', a, 0, (corner + far) / 2, 0.3, 0.19, corner - far, kerb);
    pile.box('flat', (a + far2) / 2, 0, corner, Math.abs(far2 - a), 0.19, 0.3, kerb);
    pile.box('flat', (a + far2) / 2, 0, far, Math.abs(far2 - a), 0.19, 0.3, kerb);
    // Buildings: two or three to a side, and a taller row behind them so the city goes on.
    let z = corner - 1.6;
    const cuts = rnd() < 0.5 ? [0.5] : [0.34, 0.68], ends = [...cuts, 1], room = z - (far + 1.2);
    let done = 0;
    for (const e of ends) {
      const len = (e - done) * room;
      building(pile, rnd, s, b, z, z - len + (rnd() < 0.35 ? 2.6 : 0.05), 1 + Math.floor(rnd() * 3), 11 + rnd() * 4);
      z -= len; done = e;
    }
    building(pile, rnd, s, s * (ROAD + WALK + 19), corner - 2, corner - 21, 3 + Math.floor(rnd() * 3), 14);
    building(pile, rnd, s, s * (ROAD + WALK + 19), corner - 23, far + 2, 3 + Math.floor(rnd() * 3), 14);
    for (const dz of LAMPS) lamp(pile, s, corner + dz);
    // Wrecks at the kerb and in the side street.
    const paint = ['#c9932b', '#7d2f2a', '#3c5d78', '#7f8a86', '#41583f'];
    if (rnd() < 0.8) {
      const zc = corner - 6 - rnd() * 26, burnt = rnd() < 0.6;
      car(pile, s * (ROAD - 0.6), zc, true, paint[Math.floor(rnd() * 5)], burnt);
      if (burnt) fires.push([s * (ROAD - 0.6), 1.2, zc]);
    }
    car(pile, s * (ROAD + 6 + rnd() * 6), -3 - rnd() * 6, false, paint[Math.floor(rnd() * 5)], rnd() < 0.4);
    if (rnd() < 0.45) fires.push([b - s * 1.1, 0.4, corner - 4 - rnd() * 30]);
    const place = (name, x, zp, h, yaw) => { const p = props[name]; if (!p) return;
      const m = new THREE.Mesh(p.geometry, p.material); m.position.set(x, 0.16, zp); m.scale.setScalar(h); m.rotation.y = yaw; m.castShadow = m.receiveShadow = true; g.add(m); };
    const pick = ['rubble', 'boxes', 'drum', 'barrier', 'boxes', 'drum'], size = { rubble: 1.5, boxes: 1.3, drum: 1.2, barrier: 1.2 };
    for (let i = 0; i < 6; i++) { const n = pick[Math.floor(rnd() * pick.length)]; place(n, a + s * (1.5 + rnd() * 1.4), corner - 3 - i * 6.5 - rnd() * 3, size[n], rnd() * 6.28); }
    place('barrier', s * (ROAD + 3.2), -CROSS / 2, 1.3, Math.PI / 2 + rnd() * 0.4);
  }
  // Road paint: double centre line, edge lines, zebra crossings and stop lines either side of the junction.
  const white = [0.86, 0.85, 0.8], y = 0.02;
  const stripe = (x, w, z0, z1) => pile.flat('paint', x - w / 2, x + w / 2, z0, z1, y, 3, white);
  for (const x of [-0.16, 0.16]) stripe(x, 0.13, corner - 4.6, far);
  for (const s of [-1, 1]) {
    stripe(s * (ROAD - 1.9), 0.14, corner - 4.6, far);
    for (let z = corner - 6; z > far + 4; z -= 6) stripe(s * 3.3, 0.13, z, z - 2.6);
  }
  for (const z of [corner - 0.6, 3.4 - 0.0]) for (let x = -ROAD + 0.7; x < ROAD; x += 1.05) stripe(x, 0.52, z, z - 2.8);
  for (const s of [-1, 1]) stripe(s * ROAD / 2, ROAD - 0.6, corner - 4.2, corner - 4.6);
  g.add(...pile.meshes(materials));
  g.userData.fires = fires;
  return g;
}

export class Street {
  constructor(scene, materials, props) {
    this.blocks = [];
    for (let i = 0; i < BLOCKS; i++) { const b = block(911 + i * 377, materials, props); scene.add(b); this.blocks.push(b); }
  }
  roll(metres) {                                                      // how far the squad has come
    const whole = BLOCK * BLOCKS;
    this.blocks.forEach((b, i) => { b.position.z = (((metres - i * BLOCK) % whole) + whole) % whole - whole + BLOCK + 40; });
  }
  lamps() { return this.blocks.flatMap(b => [-1, 1].flatMap(s => LAMPS.map(d => [s * (ROAD - 1.1), b.position.z - CROSS + d]))); }
  fires() { return this.blocks.flatMap(b => b.userData.fires.map(f => [f[0], f[1], f[2] + b.position.z])); }
}
