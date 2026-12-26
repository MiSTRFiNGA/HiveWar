// The big one-off things of each level. Each is a 3D model made from Eric's level pictures (assets/city/<name>.bin) when there is one;
// until then `stand` builds a plain stand-in. h = height in metres, out = how far beyond the kerb its middle stands.
import { rgb } from './shapes.js';
import { ROAD } from './size.js';
import { Vector3 } from 'three';
import { hose, spine } from './biomech.js';

const DARK = rgb('#2e3a30'), HORN = rgb('#53604d'), TIP = rgb('#c9d3a4'), STEEL = rgb('#5a646b'), RUST = rgb('#8a5636'), SAP = rgb('#8dff3a');

export const HEROES = {
  outpost_hut: { h: 4.6, out: 6, stand(p, x, z, s) {
    p.box('plaster', x, 0, z, 6.4, 3.2, 8, [0.8, 0.85, 0.8], [0.5, 0.5, 0.5]); p.box('flat', x, 3.2, z, 7.4, 0.35, 9, rgb('#5d6468'));
    p.box('flat', x - s * 3.25, 0.1, z + 2, 0.12, 2.3, 1.3, rgb('#39434a')); p.box('glow', x - s * 3.25, 1.3, z - 1.6, 0.12, 1.1, 2.4, rgb('#ffd890')); } },
  neon_tower: { h: 15, out: 8, stand() {} },
  spire: { h: 24, out: 11, stand(p, x, z, s) {
    // Bone towers wound round each other, with hoses climbing between them. Taller than the houses it broke through.
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * 6.28, h = 17 + (i * 3 % 5) * 2, at = (f, y) => [x + Math.cos(a + f * 1.9) * (3.6 - 2.6 * f), y, z + Math.sin(a + f * 1.9) * (3.6 - 2.6 * f)];
      spine(p, [at(-0.15, 0), at(0.1, h * 0.2), at(0.4, h * 0.45), at(0.7, h * 0.72), at(1, h)], 0.85 - i * 0.05, new Vector3(Math.cos(a + 1), 0.2, Math.sin(a + 1)).normalize(), 1.7);
      hose(p, [at(-0.5, 0.2), at(-0.1, h * 0.12), at(0.75, h * 0.34), at(1.2, h * 0.55), at(0.9, h * 0.8)], 0.34);
    } } },
  factory_arm: { h: 7, out: 5, stand(p, x, z, s) {
    p.drum('flat', x, 0, z, 1.5, 0.9, STEEL); p.tube('flat', [[x, 0.9, z, 0.7], [x + s, 4.6, z, 0.55]], RUST); p.tube('flat', [[x + s, 4.6, z, 0.5], [x - s * 3, 6.2, z, 0.36]], RUST); p.tube('flat', [[x - s * 3, 6.2, z, 0.3], [x - s * 3.6, 4.2, z, 0.2]], STEEL); } },
  reactor_core: { h: 8, out: 6.5, stand(p, x, z) {
    p.drum('flat', x, 0, z, 3.2, 1.4, STEEL); p.egg('glow', x, 4.2, z, 2.4, 2.4, 2.4, rgb('#48ff5a')); for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.8; p.horn('flat', x + Math.cos(a) * 3.2, z + Math.sin(a) * 3.2, 7.4, 0.6, -Math.cos(a) * 2, -Math.sin(a) * 2, STEEL, DARK); } } },
  pod: { h: 3.4, out: 2, stand(p, x, z) { p.drum('flat', x, 0, z, 1.05, 0.6, DARK); p.egg('glow', x, 2, z, 0.85, 1.5, 0.85, rgb('#5dff5a'), rgb('#1f9a3a')); } },
  hive_gate: { h: 15, out: 3, across: true, stand(p, x, z, s) {
    p.horn('comb', s * (ROAD + 2.6), z, 9, 2.4, s * 1.5, 0, [1, 1, 1], [0.8, 0.9, 0.8]); p.horn('flat', s * (ROAD + 1.4), z, 15, 1.2, -s * 5.2, 0, HORN, TIP); p.egg('glow', s * (ROAD + 0.4), 4.4, z + 1.6, 0.8, 1.1, 0.8, SAP); } },
  shell_spikes: { h: 6, out: 3.4, stand(p, x, z, s) {
    p.egg('shell', x, 0, z, 3, 1, 2.6, [1, 1, 1]); for (let i = 0; i < 5; i++) p.horn('flat', x + (i - 2) * 1.1, z + (i % 2 ? 1 : -1), 3.4 + (i * 7 % 4), 0.62, (i - 2) * 0.8, (i % 2) * 1.4, rgb('#1f3338'), rgb('#8fb8a8')); } },
  egg_cluster: { h: 2.6, out: 2.6, stand(p, x, z) {
    for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 0.45 * Math.sqrt(i); p.egg('flat', x + Math.cos(a) * r, 0.7 + (1 - r / 1.6) * 0.7, z + Math.sin(a) * r, 0.42, 0.62, 0.42, rgb('#b9a78c'), rgb('#f1e6c8')); } } },
  queen_heart: { h: 13, out: 9, stand(p, x, z, s) {
    p.egg('flat', x, 6.4, z, 4.6, 5.6, 3.8, rgb('#39474a'), rgb('#6b7a78'), 14); p.box('glow', x - s * 1.6, 3.4, z + 3.2, 0.5, 6.4, 0.5, rgb('#38f0ff')); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; p.horn('flat', x + Math.cos(a) * 6, z + Math.sin(a) * 5, 9, 0.7, -Math.cos(a) * 3, -Math.sin(a) * 2.4, rgb('#4a3d33'), rgb('#2f2a26')); } } },
};

// Stand one at the side `s` of the road. The model wins; the stand-in fills the gap.
export function hero(place, pile, name, s, z, turn = 0) {
  const it = HEROES[name], x = s * (ROAD + it.out);
  if (!place(name, x, z, it.h, (s < 0 ? 0.7 : -0.7) + turn)) it.stand(pile, x, z, s);
}
