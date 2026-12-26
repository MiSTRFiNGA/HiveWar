// The fireworks for a cleared level, over the results: rockets climb, burst in front of you and rain past on every side.
// Eric's, from Skull Crush (quest/cpp/fanfare.cpp and quest_board.js at c93ecc7): the same ball, golden willow and ring,
// without its skull. Metres, you at the origin looking along -z; drawn as light only, over whatever the page shows.
import * as THREE from 'three';

export const BALL = 0, WILLOW = 1, RING = 2;
const FLIGHT = 0.75, GAP = 0.3;                  // seconds a rocket climbs, and between two rockets
const COLOURS = ['#ff2a1e', '#5dff3a', '#a24bff', '#ff8a1e', '#ffd24a', '#3ad0ff'].map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255));
const MAX = 2600, TAU = Math.PI * 2, FOV = 70, AHEAD = 1.45, SPREAD = 0.95, ABOVE = 0.22;
const FACE = 0.12, FADE = 0.38;                  // light this near your eyes is gone, and starts to go
const FLOATS = 11;                               // per spark: head(3) tail(3) width colour(3) comet

const u = (lo, hi) => lo + Math.random() * (hi - lo), mix = (a, b, k) => a + (b - a) * k;
const smooth = (lo, hi, v) => { const k = Math.max(0, Math.min(1, (v - lo) / (hi - lo))); return k * k * (3 - 2 * k); };
const direction = () => { const z = u(-1, 1), a = u(0, TAU), h = Math.sqrt(1 - z * z); return [h * Math.cos(a), h * Math.sin(a), z]; };
const scaled = (v, k) => [v[0] * k, v[1] * k, v[2] * k];

/** The order of a show: when each rocket starts, its style, its size and where across the view it bursts (-1 to 1). */
export function winShow(count) {
  const show = [{ at: 0, style: BALL, size: 1.5, slot: -0.95 }, { at: GAP, style: BALL, size: 1.5, slot: 0.95 }], styles = [WILLOW, BALL, RING];
  for (let i = 0; i < count; i++) show.push({ at: (i + 2) * GAP + 0.3, style: styles[(i + Math.floor(i / 3)) % 3], size: 2, slot: [-1, 1, 0][i % 3] * u(0.55, 0.95) });
  return show;
}

export class Fireworks {
  constructor(sound) {
    this.sound = sound; this.sparks = []; this.rockets = []; this.waiting = []; this.clock = 0; this.amount = 1;
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 20);
    this.scene = new THREE.Scene();
    const g = new THREE.InstancedBufferGeometry(), data = this.data = new THREE.InstancedInterleavedBuffer(new Float32Array(MAX * FLOATS), FLOATS).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const [name, size, at] of [['head', 3, 0], ['tail', 3, 3], ['wide', 1, 6], ['tint', 3, 7], ['comet', 1, 10]]) g.setAttribute(name, new THREE.InterleavedBufferAttribute(data, size, at));
    const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: `attribute vec3 head, tail, tint; attribute float wide, comet; varying vec2 at; varying vec3 c; varying float len, w, tailed;
        void main() {                                                  // a dot or a streak, turned to face you
          vec3 d = tail - head, v = normalize(-(head + tail) * .5); len = length(d); w = wide; c = tint; tailed = comet;
          vec3 dir, side;
          if (len < 1e-5) { side = normalize(cross(v, vec3(0., 1., .001))); dir = cross(side, v); len = 0.; }
          else { dir = d / len; side = cross(dir, v); side = length(side) < 1e-5 ? vec3(1., 0., 0.) : normalize(side); }
          float t = mix(-w, len + w, position.y); at = vec2(position.x * w, t);
          gl_Position = projectionMatrix * viewMatrix * vec4(head + dir * t + side * at.x, 1.); }`,
      fragmentShader: `varying vec2 at; varying vec3 c; varying float len, w, tailed;
        void main() {
          float dist = length(vec2(at.x, at.y - clamp(at.y, 0., len))) / w, fade = 1., white = .7;
          if (tailed > .5) { float along = clamp(at.y / max(len, 1e-5), 0., 1.); fade = (1. - along) * (1. - along);
            dist = min(length(at) / w, dist / mix(.55, .12, along)); white = .9 * fade * fade; }
          if (dist >= 1.) discard;
          float bright = max(c.r, max(c.g, c.b));
          gl_FragColor = vec4((c * (1. - dist) * (1. - dist) + vec3(1., .97, .9) * bright * exp(-dist * dist * 14.) * white) * fade, 0.); }`,
    }));
    mesh.frustumCulled = false; this.geometry = g; this.scene.add(mesh);
  }

  get busy() { return this.waiting.length + this.rockets.length + this.sparks.length > 0; }
  /** Start a show. `amount`: 1 for every spark, less on a slow phone. */
  play(show, amount = 1) { this.clear(); this.amount = amount; this.clock = 0; this.waiting = show; }
  /** No more rockets; what is in the air burns out. */
  finish() { this.waiting = []; }
  clear() { this.waiting = []; this.rockets = []; this.sparks = []; }

  add(s) { if (this.sparks.length < MAX) this.sparks.push({ vel: [0, 0, 0], bright: 1, age: 0, gravity: 0, drag: 0, stretch: 0, twinkle: false, haze: false, ...s }); }

  launch({ style, size, slot }) {
    // On a tall phone the sides are near the middle, so the bursts move in with them.
    const half = AHEAD * Math.tan(FOV * Math.PI / 360) * this.camera.aspect, across = Math.min(SPREAD, half * 0.72);
    this.rockets = [...this.rockets, { style, size, col: COLOURS[Math.floor(Math.random() * COLOURS.length)], age: 0, trail: 0,
      from: [slot * across * 0.5, -1.1, -AHEAD - 0.1], to: [slot * across, ABOVE + u(-0.12, 0.2), -AHEAD + 0.35 * slot * slot] }];
    this.sound.clip('firework-launch', 0.7, slot * 0.7);
  }

  trail(k, dt) {
    const t = Math.min(1, k.age / FLIGHT), ease = 1 - (1 - t) * (1 - t), at = k.from.map((v, i) => mix(v, k.to[i], ease)); at[1] += 0.12 * Math.sin(t * Math.PI);
    for (k.trail += dt * 150 * this.amount; k.trail >= 1; k.trail--)
      this.add({ pos: at.map(v => v + u(-0.006, 0.006)), vel: scaled(direction(), 0.12), size: u(0.004, 0.008), gravity: 0.5, bright: 1.2, col: [1, 0.72, 0.32], life: u(0.25, 0.55) });
  }

  explode(k) {
    const { to, col, size } = k, n = count => Math.round(count * this.amount), big = 0.35 + 0.05 * size;
    this.add({ pos: to, haze: true, size: big * 0.5, bright: 0.8, col: [1, 0.8, 0.5], life: 0.22 });           // the flash, then its lit smoke
    for (let i = 0; i < 5; i++) { const d = direction(); this.add({ pos: to.map((v, j) => v + d[j] * 0.3 * big), vel: scaled(direction(), 0.12), haze: true, size: big * u(0.35, 0.6), bright: 0.1, col, life: u(0.9, 1.5) }); }
    if (k.style === WILLOW) {                                          // long golden strands that droop and rain down
      for (let i = 0; i < n(150); i++) { const d = direction(); d[1] = Math.abs(d[1]) * 0.8 + 0.1;
        this.add({ pos: to, drag: 1.9, gravity: 1.1, stretch: 0.38, vel: scaled(d, (0.9 + 0.2 * size) * 1.9 * u(0.6, 1.05)), size: u(0.009, 0.014), bright: 1.2, twinkle: true, col: [1, u(0.4, 0.6), 0.1], life: u(2, 3) }); }
    } else if (k.style === RING) {                                     // a tilted hoop that opens around you, a small ball in its middle
      const axis = new THREE.Vector3(...direction()), a = new THREE.Vector3(...(Math.abs(axis.y) > 0.9 ? [1, 0, 0] : [0, 1, 0])).cross(axis).normalize(), b = axis.clone().cross(a), hoop = n(120), reach = (0.95 + 0.2 * size) * 2.1;
      for (let i = 0; i < n(170); i++) { const on = i < hoop, t = TAU * i / hoop, c = Math.cos(t), s = Math.sin(t);
        this.add({ pos: to, drag: 2.1, gravity: 0.3, stretch: 0.16, vel: on ? [0, 1, 2].map(j => (a.getComponent(j) * c + b.getComponent(j) * s) * reach) : scaled(direction(), 0.35 * reach), size: 0.014, bright: 1.5, col: on ? col : [1, 0.85, 0.5], life: u(1.4, 1.9) }); }
    } else for (let i = 0; i < n(230); i++) { const heart = i % 4 === 0;   // a ball of stars with a white-gold heart
      this.add({ pos: to, drag: 2.1, gravity: 0.35, stretch: 0.14, vel: scaled(direction(), (0.75 + 0.2 * size) * 2.1 * (heart ? u(0.3, 0.5) : u(0.9, 1.05))), size: u(0.011, 0.017), bright: 1.5, twinkle: i % 3 === 0, col: heart ? [1, 0.82, 0.45] : col.map(v => mix(v, 1, 0.12)), life: u(1.3, 2) }); }
    this.sound.clip(k.style === WILLOW ? 'firework-willow' : 'firework-burst', 1.4, k.to[0] * 0.7);
  }

  step(dt) {
    this.clock += dt;
    const due = this.waiting.filter(r => r.at <= this.clock); this.waiting = this.waiting.filter(r => r.at > this.clock); due.forEach(r => this.launch(r));
    for (const k of this.rockets) { k.age += dt; this.trail(k, dt); if (k.age >= FLIGHT) this.explode(k); }
    this.rockets = this.rockets.filter(k => k.age < FLIGHT);
    for (const s of this.sparks) {
      s.age += dt;
      const keep = Math.exp(-s.drag * dt), way = s.drag > 0 ? (1 - keep) / s.drag : dt;   // drag taken exactly: the same shape at any frame rate
      s.vel = [s.vel[0], s.vel[1] - s.gravity * dt, s.vel[2]]; s.pos = s.pos.map((v, i) => v + s.vel[i] * way); s.vel = scaled(s.vel, keep);
    }
    this.sparks = this.sparks.filter(s => s.age < s.life);
  }

  draw(renderer, aspect) {
    this.camera.aspect = aspect; this.camera.updateProjectionMatrix();
    let n = 0;
    for (const s of this.sparks) {
      const near = Math.hypot(...s.pos), k = s.age / s.life, back = Math.min(s.stretch, s.age);
      let alpha = s.bright * Math.min(1, s.age / 0.03) * (1 - k * k) * smooth(FACE, FADE, near);
      if (s.twinkle) alpha *= 0.6 + 0.4 * Math.sin(s.age * 26 + s.size * 9000);
      if (alpha <= 0.002) continue;
      const wide = s.haze ? Math.min(s.size * (0.5 + 0.5 * Math.sqrt(k)), near * 0.4) : Math.min(s.size, near * 0.05);
      this.data.array.set([...s.pos, ...s.pos.map((v, i) => v - s.vel[i] * back), wide, ...scaled(s.col, alpha), s.stretch > 0 ? 1 : 0], n++ * FLOATS);
    }
    this.geometry.instanceCount = n; this.data.needsUpdate = true;
    renderer.render(this.scene, this.camera);
  }
}
