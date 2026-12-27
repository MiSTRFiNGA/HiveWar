// Three blocks of a level's place, laid end to end, that roll toward the camera and wrap round.
import * as THREE from 'three';
import { Pile, dice } from './shapes.js';
import { BLOCK, CROSS } from './size.js';

const BLOCKS = 3;

export class Street {
  constructor(scene, look, materials, props) {
    this.scene = scene;
    this.blocks = Array.from({ length: BLOCKS }, (_, nth) => {
      const group = new THREE.Group(), pile = new Pile(), lights = [];
      const place = (name, x, z, h, yaw, tilt = 0, wide = 1) => {      // wide stretches it sideways
        const p = props[name];
        if (!p) return false;
        const m = new THREE.Mesh(p.geometry, p.material);
        m.position.set(x, 0.1, z); m.scale.set(h * wide, h, h); m.rotation.set(0, yaw, tilt); m.castShadow = m.receiveShadow = true;
        group.add(m);
        return true;
      };
      place.has = name => !!props[name];
      look.build({ rnd: dice(911 + nth * 377), pile, lights, place, nth }, look);
      this.built = pile.meshes(materials);
      group.add(...this.built);
      group.userData = { lights, own: this.built };
      scene.add(group);
      return group;
    });
  }
  roll(metres) {                                                      // how far the squad has come
    const whole = BLOCK * BLOCKS;
    this.blocks.forEach((b, i) => { b.position.z = (((metres - i * BLOCK) % whole) + whole) % whole - whole + BLOCK + 40; });
  }
  crossings() { return this.blocks.map(b => b.position.z - CROSS / 2); }     // the middle of each side street, up the road
  // [kind, x, y, z, colour, size] of every fire, lamp, smoke and glow, where it is now
  lights() { return this.blocks.flatMap(b => b.userData.lights.map(l => [l[0], l[1], l[2], l[3] + b.position.z, l[4], l[5]])); }
  clear() { for (const b of this.blocks) { this.scene.remove(b); b.userData.own.forEach(m => m.geometry.dispose()); } }
}
