// The growth taking over the city: ribbed hoses, long spines and black tendons. Our own shapes, built in code.
import * as THREE from 'three';
import { rgb } from './shapes.js';
import { ROAD, WALK } from './size.js';

const BONE = rgb('#a39d8f'), GREY = rgb('#98a1ad'), OIL = rgb('#252a33'), PALE = '#a9d4ff';
const RIB = 0.55;                                                     // hose ribs repeat every this many times its radius

// A curve through [x, y, z] points, walked in equal steps.
function walk(points, step) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)), false, 'centripetal'), long = curve.getLength(), n = Math.max(3, Math.ceil(long / step));
  return { long, spots: curve.getSpacedPoints(n) };
}

const thin = f => Math.min(1, 0.35 + 5 * f, 0.12 + 3 * (1 - f));       // both ends taper into the wall or the ground

export function hose(pile, points, r, shade = GREY, sides = 9) {
  const { long, spots } = walk(points, r * 1.5), n = spots.length - 1;
  pile.tube('hose', spots.map((p, i) => [p.x, p.y, p.z, r * thin(i / n)]), shade, shade, sides, i => i / n * long / (r * RIB));
}

export function tendon(pile, points, r) {
  const { spots } = walk(points, 0.55), n = spots.length - 1;
  pile.tube('oil', spots.map((p, i) => [p.x, p.y, p.z, r * (1 - 0.75 * i / n)]), OIL, OIL, 5);
}

// Vertebrae strung along a curve: waisted bones with a dark ribbed joint between each two. `out` is the way the ribs point,
// `spike` how long they are.
const WAIST = [0.98, 1, 0.74, 0.7, 0.76, 1, 0.97], JOINT = [0.8, 0.86, 0.8];
export function spine(pile, points, r, out, spike = 1.5, sides = 9) {
  const { spots } = walk(points, r * 0.27), n = spots.length - 1, size = i => r * thin(i / n);
  const run = (mat, from, shape, shade) => {
    const part = spots.slice(from, from + shape.length);
    if (part.length > 1) pile.tube(mat, part.map((p, j) => [p.x, p.y, p.z, size(from + j) * shape[j]]), shade, shade, sides, j => j * (mat === 'hose' ? 1.5 : 0.16));
  };
  for (let i = 0; i < n; i += 8) {
    run('bone', i, WAIST, BONE); run('hose', i + 6, JOINT, OIL);
    const p = spots[Math.min(n, i + 3)], q = spots[Math.max(0, i - 1)], k = size(i), reach = k * spike, along = new THREE.Vector3().subVectors(p, q).normalize();
    const side = new THREE.Vector3().crossVectors(along, out).normalize();
    // Two stubby wings with knobbed ends, and one keel facing the street.
    for (const [dir, long] of [[side, 1], [side.clone().negate(), 1], [out, 1.25]]) {
      const to = f => p.clone().addScaledVector(dir, k * 0.6 + reach * long * f).addScaledVector(along, -reach * 0.35 * f), a = to(0), b = to(0.55), c = to(0.88), d = to(1);
      pile.tube('bone', [[a.x, a.y, a.z, k * 0.34], [b.x, b.y, b.z, k * 0.15], [c.x, c.y, c.z, k * 0.19], [d.x, d.y, d.z, k * 0.05]], BONE, BONE, 6, j => j * 0.2);
    }
  }
}

// One building overrun: spines and hoses down its front from z0 back to z1, tendons fanning over the wall and the pavement.
export function overrun(pile, rnd, lights, s, front, z0, z1, high, much) {
  const long = z0 - z1, out = new THREE.Vector3(-s, 0.25, 0).normalize(), at = () => z0 - 1 - rnd() * (long - 2);
  const kerb = f => front - s * (WALK * f), big = Math.max(1, Math.round(long / 9 * much));
  for (let i = 0; i < big; i++) {
    const z = at(), w = (rnd() - 0.5) * 7, h = high * (0.75 + rnd() * 0.35), r = 0.34 + rnd() * 0.16;
    spine(pile, [[front + s * 1.6, h + 0.5, z + w], [front - s * 0.35, h + 0.2, z + w * 0.9], [front - s * 0.55, h * 0.62, z + w * 0.25], [front - s * 0.5, h * 0.3, z - w * 0.15], [kerb(0.35), 0.5, z], [kerb(0.7), 0.25, z + w * 0.4], [kerb(0.95), 0.05, z + w * 0.9]], r, out, 1.6 + rnd() * 1.1);
    lights.push(['glow', front - s * 1.2, h * 0.5, z, PALE, 3]);
  }
  for (let i = 0; i < Math.round(long / 3.2 * much); i++) {
    const z = at(), w = (rnd() - 0.5) * 9, h = high * (0.35 + rnd() * 0.6), r = 0.16 + rnd() * rnd() * 0.32, e = 0.25 + rnd() * 0.72;
    hose(pile, [[front + s * 0.8, h, z + w], [front - s * 0.5, h + 0.25, z + w * 0.92], [front - s * (0.6 + rnd() * 0.7), h * 0.55, z + w * 0.5], [front - s * 0.45, 1, z], [kerb(e * 0.6), r * 0.9, z - w * 0.2], [kerb(e), r * 0.8, z - w * 0.55], [kerb(e * 0.7), r * 0.7, z - w * 1.05], [front - s * 0.1, 0.1, z - w * 1.2]], r, rnd() < 0.3 ? BONE : GREY);
  }
  for (let i = 0; i < Math.round(long * 1.5 * much); i++) {
    const z = at(), h = rnd() * high, w = (rnd() - 0.5) * 5;
    tendon(pile, rnd() < 0.55 ? [[front - s * 0.05, h + 1.5, z], [front - s * 0.2, h * 0.7, z + w * 0.4], [front - s * 0.12, h * 0.4, z + w * 0.7], [front - s * 0.3, 0.1, z + w]]
      : [[front - s * 0.1, 1.2, z], [front - s * 0.6, 0.24, z + w * 0.3], [kerb(0.6), 0.2, z + w * 0.5], [kerb(0.9 + rnd() * 0.3), 0.06, z + w]], 0.05 + rnd() * 0.1);
  }
}

// An opened rib cage: huge bone ribs curling up from both pavements toward the road, a spine along each kerb, hoses between.
// It stops short of the road, so the swarm is never hidden.
export function ribcage(pile, rnd, z0, count = 6, gap = 2.7) {
  for (const s of [-1, 1]) {
    const foot = ROAD + WALK * 0.72, z1 = z0 - gap * (count - 1);
    spine(pile, [[s * foot, 0.1, z0 + 3.4], [s * foot, 0.55, z0 + 1], [s * (foot + 0.15), 0.7, (z0 + z1) / 2], [s * foot, 0.5, z1 - 1], [s * foot, 0.1, z1 - 3.4]], 0.5, new THREE.Vector3(-s, 0.3, 0).normalize(), 1.4);
    for (let i = 0; i < count; i++) {
      const z = z0 - i * gap, big = 0.72 + 0.28 * Math.sin((i + 0.5) / count * Math.PI), h = 7.6 * big, lean = (rnd() - 0.5) * 0.7;
      const at = [[foot, 0.6, 0.42], [foot + 0.95, h * 0.3, 0.4], [foot + 0.85, h * 0.62, 0.33], [foot - 0.35, h * 0.88, 0.24], [foot - 2.1, h, 0.14], [foot - 3.5, h * 0.97, 0.03]];
      const { spots } = walk(at.map(([x, y]) => [s * x, y, z + lean * y / h]), 0.45), n = spots.length - 1;
      pile.tube('bone', spots.map((p, j) => { const f = j / n * 5, k = Math.min(4, Math.floor(f)); return [p.x, p.y, p.z, at[k][2] + (at[k + 1][2] - at[k][2]) * (f - k)]; }), BONE, BONE, 9, j => j * 0.12);
      for (let t = 0; t < 3; t++) { const y = h * (0.35 + rnd() * 0.5), y2 = h * (0.3 + rnd() * 0.5); if (i < count - 1) tendon(pile, [[s * (foot + 0.75), y, z], [s * (foot + 0.55), Math.min(y, y2) - 0.7, z - gap / 2], [s * (foot + 0.75), y2, z - gap]], 0.07 + rnd() * 0.07); }
    }
    for (let i = 0; i < 3; i++) hose(pile, [[s * (foot + 0.6), 0.3, z0 + 4], [s * (foot - 0.9 + i * 0.6), 0.5 + rnd(), z0 - 1], [s * (foot + 0.9 - i * 0.7), 0.9 + rnd() * 1.4, (z0 + z1) / 2], [s * (foot - 0.6 + i * 0.4), 0.5, z1], [s * (foot + 0.4), 0.2, z1 - 4]], 0.2 + rnd() * 0.12);
  }
}

// Ribs round a hose, as colour, bump and shine drawn once on a small canvas.
export function hoseMaterial(tone) {
  const draw = paint => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 8; c.height = 64; paint(g); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const map = draw(g => { const k = g.createLinearGradient(0, 0, 0, 64); k.addColorStop(0, '#0c0e12'); k.addColorStop(0.16, '#5d636c'); k.addColorStop(0.5, '#ffffff'); k.addColorStop(0.84, '#5d636c'); k.addColorStop(1, '#0c0e12'); g.fillStyle = k; g.fillRect(0, 0, 8, 64); });
  map.colorSpace = THREE.SRGBColorSpace;
  const bump = draw(g => { for (let y = 0; y < 64; y++) { const a = Math.cos((y + 0.5) / 64 * Math.PI) * 0.85; g.fillStyle = `rgb(128,${128 + a * 110},${255 * Math.sqrt(1 - a * a * 0.74)})`; g.fillRect(0, y, 8, 1); } });
  return new THREE.MeshStandardMaterial({ vertexColors: true, map, normalMap: bump, color: tone, roughness: 0.3, metalness: 0.15 });
}
