// The big one-off things of each level. Each is a 3D model made from Eric's level pictures (assets/city/<name>.bin) when there is one;
// until then `stand` builds a plain stand-in. h = height in metres, out = how far beyond the kerb its middle stands,
// yaw = the turn on the left and on the right side of the road (else a little toward the road), wide = stretched sideways by this much,
// tint = the model's paint is multiplied by this, wet = how smooth it shines (0 is a mirror).
import { rgb } from './shapes.js';
import { ROAD } from './size.js';
import { Vector3 } from 'three';
import { hose, spine } from './biomech.js';

const DARK = rgb('#2b3036'), STEEL = rgb('#5a646b'), RUST = rgb('#6b4533');

export const HEROES = {
  outpost_hut: { h: 4.6, out: 5, yaw: [0.25, Math.PI + 0.25], stand(p, x, z, s) {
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
  factory_arm: { h: 7, out: 3.6, yaw: [Math.PI + 0.35, -0.35], stand(p, x, z, s) {
    p.drum('flat', x, 0, z, 1.5, 0.9, STEEL); p.tube('flat', [[x, 0.9, z, 0.7], [x + s, 4.6, z, 0.55]], RUST); p.tube('flat', [[x + s, 4.6, z, 0.5], [x - s * 3, 6.2, z, 0.36]], RUST); p.tube('flat', [[x - s * 3, 6.2, z, 0.3], [x - s * 3.6, 4.2, z, 0.2]], STEEL); } },
  reactor_core: { h: 8, out: 6.5, stand(p, x, z) {
    p.drum('flat', x, 0, z, 3.2, 1.2, STEEL); p.egg('oil', x, 4.2, z, 2.7, 3.2, 2.7, rgb('#252a33'), rgb('#39404c'), 14);
    for (let i = 0; i < 6; i++) { const a = i * 1.05, c = Math.cos(a), d = Math.sin(a); hose(p, [[x + c * 3, 0.6, z + d * 3], [x + c * 4.2, 3.4, z + d * 4.2], [x + c * 2.4, 6.6, z + d * 2.4], [x, 7.6, z]], 0.34); } } },
  pod: { h: 3.4, out: 2, stand(p, x, z) { p.drum('flat', x, 0, z, 1.05, 0.6, DARK); p.egg('glow', x, 2, z, 0.7, 1.3, 0.7, rgb('#8fa9b4'), rgb('#4c5c66')); } },
  hive_gate: { h: 16, out: 3, across: true, wide: 1.4, stand(p, x, z) {
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const a = i * 1.05, r = 1.5; hose(p, [[s * (ROAD + 2.4) + Math.cos(a) * r, 0, z + Math.sin(a) * r], [s * (ROAD + 1.9) + Math.cos(a) * r * 0.7, 7, z + Math.sin(a) * r * 0.7], [s * (ROAD + 0.8), 13.5, z + Math.sin(a) * 0.5]], 0.55); }
    spine(p, [[-ROAD - 1.6, 12.6, z], [-ROAD * 0.5, 14.6, z], [0, 15.2, z], [ROAD * 0.5, 14.6, z], [ROAD + 1.6, 12.6, z]], 0.8, new Vector3(0, 1, 0), 1.6); } },
  shell_spikes: { h: 6, out: 3.4, stand(p, x, z, s) {
    for (let i = 0; i < 5; i++) p.horn('bone', x + (i - 2) * 0.8, z + (i % 2 ? 0.8 : -0.8), 3.4 + (i * 7 % 4), 0.4, (i - 2) * 0.7, (i % 2) * 1.2, rgb('#4d4a44'), rgb('#a39d8f')); } },
  egg_cluster: { h: 2.2, out: 2.6, tint: '#5f6064', wet: 0.24, stand(p, x, z) {
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.5 * Math.sqrt(i); p.egg('flat', x + Math.cos(a) * r, 0.8 + (1 - r / 1.6) * 0.6, z + Math.sin(a) * r, 0.42, 0.62, 0.42, rgb('#3f3933'), rgb('#7d7468')); } } },
  queen_heart: { h: 13, out: 9, stand(p, x, z, s) {
    p.egg('oil', x, 6, z, 2.6, 4.6, 2.4, rgb('#252a33'), rgb('#39404c'), 14);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, c = Math.cos(a), d = Math.sin(a); spine(p, [[x + c * 2, 0.2, z + d * 2], [x + c * 4, 4, z + d * 4], [x + c * 3.6, 8.5, z + d * 3.6], [x + c * 0.8, 12, z + d * 0.8]], 0.36, new Vector3(c, 0, d)); } } },
};

// Stand one at the side `s` of the road. The model wins; the stand-in fills the gap.
export function hero(place, pile, name, s, z, turn = 0) {
  const it = HEROES[name], x = it.across ? 0 : s * (ROAD + it.out);
  const yaw = it.across ? 0 : it.yaw ? it.yaw[s < 0 ? 0 : 1] : s < 0 ? 0.7 : -0.7;
  if (!place(name, x, z, it.h, yaw + turn, 0, it.wide)) it.stand(pile, x, z, s);
}
