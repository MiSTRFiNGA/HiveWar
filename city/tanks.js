// The two tanks that come up beside the squad: they roll in from behind, shake on their tracks, kick when they fire and roll off again.
import * as THREE from 'three';
import { ROAD } from './size.js';

/* global G */
const TALL = 2.35, SIDE = 5.6, HALF_WIDE = 1.75, HOME_Z = 1.6, BEHIND = 17, STAY = 8, ROLL_IN = 1.1, ROLL_OUT = 0.8;   // metres and seconds
const MUZZLE = { y: 1.92, z: -1.95 };

function plain() {                                                    // stands in when the model is missing
  const g = new THREE.Group(), box = (w, h, d, x, y, z, c) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: c })); b.position.set(x, y, z); b.castShadow = true; g.add(b); };
  for (const s of [-1, 1]) box(0.75, 0.85, 4.2, s * 1.15, 0.45, 0, '#23282c');
  box(2.1, 0.75, 3.9, 0, 0.85, 0, '#2c3a4a'); box(1.6, 0.6, 1.9, 0, 1.5, 0.2, '#33445a'); box(0.26, 0.26, 2.9, 0, 1.55, -2, '#2b3338');
  return g;
}

// model: {geometry, material} one unit tall and facing +z, or nothing.
export function makeTanks({ scene, model, glow, smoke }) {
  const pair = [-1, 1].map(side => {
    const spot = new THREE.Group();
    if (model) { const t = new THREE.Mesh(model.geometry, model.material); t.castShadow = t.receiveShadow = true; t.scale.setScalar(TALL); t.rotation.y = Math.PI; spot.add(t); } else spot.add(plain());
    spot.visible = false; scene.add(spot);
    return { side, spot };
  });
  let kick = 0, fired = 0;

  return {
    draw(dt, squadX) {
      const left = G.vehicleT, there = left > 0;
      for (const { spot } of pair) spot.visible = there;
      if (!there) { fired = kick = 0; return; }
      if (G.vehicleFire > fired + 0.2) kick = 1;                       // the game has just let both guns off
      fired = G.vehicleFire; kick = Math.max(0, kick - dt * 3.2);
      const came = Math.min(1, (STAY - left) / ROLL_IN), goes = Math.max(0, 1 - left / ROLL_OUT), away = Math.max((1 - came) ** 2, goes * goes);
      for (const { side, spot } of pair) {
        const x = Math.max(-ROAD + HALF_WIDE, Math.min(ROAD - HALF_WIDE, squadX + side * SIDE)), z = HOME_Z + away * BEHIND + kick * kick * 0.45;
        spot.position.set(x, 0.02 + Math.abs(Math.sin(G.t * 23 + side)) * 0.025, z);
        spot.rotation.set(kick * 0.05 + Math.sin(G.t * 9 + side) * 0.006, Math.max(-0.12, Math.min(0.12, (squadX + side * SIDE - x) * -0.03)), Math.sin(G.t * 11 + side * 2) * 0.008);
        if (kick > 0.55) { const k = (kick - 0.55) / 0.45; glow.add(x, MUZZLE.y, z + MUZZLE.z - 0.3, 3.4 * k, 1, 0.6, 0.25, k); glow.add(x, MUZZLE.y, z + MUZZLE.z, 1.4, 1, 0.95, 0.8, k); glow.add(x, 0.1, z + MUZZLE.z, 7, 0.6, 0.3, 0.1, 0.5 * k); }
        if (Math.random() < dt * 9) smoke({ x: x + (Math.random() - 0.5) * 1.6, y: 0.3, z: z + 2.2, t: 0, life: 0.9 + Math.random() * 0.5, size: 0.9, dark: 0.2 });
      }
    },
  };
}
