// Builds a stretch of scenery out of simple shapes, gathered into one mesh per material.
import * as THREE from 'three';

const FLOORS = ['asphalt', 'paving', 'paint', 'concrete', 'steel', 'resin', 'shell', 'brood', 'queen', 'glow'];

export function dice(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
export const rgb = (hex, k = 1) => { const c = new THREE.Color(hex); return [c.r * k, c.g * k, c.b * k]; };

// Collects quads per material, then makes one mesh of each.
export class Pile {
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
  // A skin over rings of points (each ring the same length): horns, roots, eggs, tanks. `smooth` shares corners.
  skin(mat, rings, shade, tip = shade, size = 4, down = null) {
    const s = this.sets[mat] || (this.sets[mat] = { p: [], u: [], c: [], i: [] }), n = s.p.length / 3, w = rings[0].length;
    rings.forEach((ring, r) => ring.forEach((p, k) => {
      const f = r / (rings.length - 1);
      s.p.push(...p); s.u.push(k / (w - 1) * 2, down ? down(r) : r * 2 / size); s.c.push(...shade.map((v, i) => v + (tip[i] - v) * f));
    }));
    for (let r = 0; r < rings.length - 1; r++) for (let k = 0; k < w - 1; k++) {
      const a = n + r * w + k, b = a + 1, c = a + w, d = c + 1;
      s.i.push(a, c, b, b, c, d);
    }
  }
  // A tube through points [x, y, z, radius].
  tube(mat, path, shade, tip, sides = 7, down = null) {   // down(i) = how far along the picture ring i is
    const v = path.map(p => new THREE.Vector3(p[0], p[1], p[2])), up = new THREE.Vector3(0, 0, 1);
    this.skin(mat, v.map((p, i) => {
      const along = new THREE.Vector3().subVectors(v[Math.min(v.length - 1, i + 1)], v[Math.max(0, i - 1)]).normalize();
      const a = new THREE.Vector3().crossVectors(along, Math.abs(along.z) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).normalize(), b = new THREE.Vector3().crossVectors(along, a);
      return Array.from({ length: sides + 1 }, (_, k) => { const t = -k / sides * Math.PI * 2, r = path[i][3]; return [p.x + (a.x * Math.cos(t) + b.x * Math.sin(t)) * r, p.y + (a.y * Math.cos(t) + b.y * Math.sin(t)) * r, p.z + (a.z * Math.cos(t) + b.z * Math.sin(t)) * r]; });
    }), shade, tip, 4, down);
  }
  // A curved horn from the ground at x, z: height h, thick r at the root, its tip leaning over by (lx, lz).
  horn(mat, x, z, h, r, lx, lz, shade, tip) {
    this.tube(mat, Array.from({ length: 7 }, (_, i) => { const f = i / 6; return [x + lx * f * f, h * Math.sin(f * 1.45) / Math.sin(1.45), z + lz * f * f, r * (1 - f * 0.94)]; }), shade, tip);
  }
  // An egg, mound or tank top: half sizes rx, ry, rz about x, y, z.
  egg(mat, x, y, z, rx, ry, rz, shade, tip, sides = 8) {
    this.skin(mat, Array.from({ length: 6 }, (_, i) => { const f = -1.57 + i / 5 * 3.14;
      return Array.from({ length: sides + 1 }, (_, k) => { const t = k / sides * Math.PI * 2; return [x + Math.cos(t) * Math.cos(f) * rx, y + Math.sin(f) * ry, z + Math.sin(t) * Math.cos(f) * rz]; }); }), shade, tip);
  }
  drum(mat, x, y, z, r, h, shade, tip, sides = 12) {
    this.tube(mat, [[x, y, z, r], [x, y + h, z, r]], shade, tip, sides);
    this.egg(mat, x, y + h, z, r, r * 0.22, r, tip || shade, tip, sides);
  }
  meshes(materials) {
    return Object.entries(this.sets).map(([name, s]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(s.u, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(s.c, 3));
      g.setIndex(s.i);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, materials(name));
      m.castShadow = !FLOORS.includes(name);
      m.receiveShadow = true;
      return m;
    });
  }
}
