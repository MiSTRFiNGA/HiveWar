// Vehicles standing in the road: shots dent them, set them alight and blow them up, and the blast throws them over the kerb.
// Running into one costs soldiers. Metres and seconds; the squad's front row is at z = 0, up the street is negative.
import * as THREE from 'three';
import { ROAD } from './size.js';

/* global G, CFG, gates, enemies, bullets, pickups, playerY, roadHalfWidthAtY, squadPower, loseUnits, aoe, grenadeBlast */
const KINDS = { car_sedan: 1.45, car_pickup: 1.8, car_truck: 2.9, car_bus: 3, wreck_sedan: 1.45, wreck_van: 2.3 };   // how tall each stands
const HEAVY = 2.2;                       // taller than this: twice as tough and a bigger blast
const FIRST = 7, EVERY = [6, 11], FROM = -60, GONE = 16, MOST = 5;
const HEALTH = { base: 13, level: 2 };  // seconds of plain rifle fire, more or less, times the squad's strength
const GRAVITY = 17, BESIDE = 1.9;        // it comes down this far beyond the kerb
const RAM_LOSS = 3;
const roll = (a, b) => a + Math.random() * (b - a);

export function makeCars({ scene, props, glow, smoke, sound, laneX, laneZ, M, LANE, bar, ink }) {
  const names = Object.keys(KINDS).filter(n => props[n]), sound3 = (k, c, l) => sound.play(k, c.x, c.z, l);
  const looks = Object.fromEntries(names.map(n => {
    const { geometry, material } = props[n], burnt = material.clone(), box = new THREE.Box3().setFromBufferAttribute(geometry.attributes.position), size = box.getSize(new THREE.Vector3());
    burnt.color.set('#4a403a'); burnt.roughness = 0.95;
    return [n, { geometry, material, burnt, size, mid: box.getCenter(new THREE.Vector3()) }];
  }));
  let cars = [], wait = FIRST;
  const gameY = z => playerY() + z / M, gameX = (x, y) => CFG.W / 2 + x / LANE * roadHalfWidthAtY(y);

  function add(name, x, z, yaw) {
    const look = looks[name], h = KINDS[name], spot = new THREE.Group(), body = new THREE.Mesh(look.geometry, look.material);
    body.castShadow = body.receiveShadow = true; body.scale.setScalar(h); body.position.copy(look.mid).multiplyScalar(-h);
    spot.add(body); scene.add(spot);
    const c = Math.abs(Math.cos(yaw)), s = Math.abs(Math.sin(yaw)), w = look.size.x * h, l = look.size.z * h, big = h > HEAVY;
    const hp = (HEALTH.base + HEALTH.level * G.level) * squadPower(Math.max(1, G.squad)) * (big ? 2 : 1);
    cars.push({ name, spot, body, h, big, x, z, y: h / 2, yaw, roll: 0, halfX: (w * c + l * s) / 2, halfZ: (l * c + w * s) / 2, hp, full: hp, t: 0, hit: 0, state: 'stands' });
  }
  function arrive(dt) {
    if (G.state !== 'play' || !names.length || (wait -= dt) > 0) return;
    if (cars.length >= MOST || gates.some(g => g.live && Math.abs(laneZ(g.y + g.h) - FROM) < 9)) { wait = 1; return; }     // never across a barrier
    wait = roll(...EVERY);
    const side = Math.random() < 0.5 ? -1 : 1, pick = () => names[Math.floor(Math.random() * names.length)];
    add(pick(), side * roll(1, 5), FROM, roll(-0.5, 0.5) + (Math.random() < 0.35 ? Math.PI / 2 : 0));
    if (G.level > 2 && Math.random() < 0.35) add(pick(), -side * roll(3.5, 5.6), FROM - roll(5, 8), roll(-0.5, 0.5));
  }
  // The blast: everything near it is thrown, and the car turns over in the air and lands beside the road.
  function blow(c, push = 0) {
    const side = Math.sign(push || c.x || roll(-1, 1)) || 1, y = gameY(c.z), x = gameX(c.x, y);
    c.state = 'flies'; c.hp = 0; c.t = 0; c.body.material = looks[c.name].burnt;
    c.vy = roll(9, 11.5) * (c.big ? 0.85 : 1);
    const air = 2 * c.vy / GRAVITY;
    c.vx = (side * (ROAD + BESIDE + c.h * 0.3) - c.x) / air; c.vz = roll(-3, 0); c.spin = -side * Math.PI * (c.big ? 1 : 3) / air; c.twist = roll(-1.2, 1.2);
    aoe(x, y, c.big ? 150 : 115, 30);
    for (let i = 0; i < 9; i++) smoke({ x: c.x + roll(-1.5, 1.5), y: roll(0.3, 2), z: c.z + roll(-1.5, 1.5), t: 0, life: roll(0.8, 1.8), size: roll(1.6, 3), dark: 0.1 });
    for (let i = 0; i < 3; i++) { const p = pickups.alloc(); if (p) Object.assign(p, { x: x + roll(-40, 40), y: y + roll(-20, 30), kind: i ? 1 : 0 }); }
    G.shake = Math.max(G.shake, c.big ? 11 : 8); G.credits += c.big ? 12 : 6;
    sound3('car_blast', c);
  }
  function struck(c) {
    bullets.each(b => {
      if (c.state !== 'stands') return;
      const z = laneZ(b.y), x = laneX(b.x, b.y);
      if (Math.abs(x - c.x) > c.halfX + 0.25 || z > c.z + c.halfZ + 0.4 || z < c.z - c.halfZ - 0.9) return;
      if (b._cars === c) return;
      c.hp -= b.dmg * (b.burn > 0 ? 3 : 1); c.hit = 0.12;
      for (let i = 0; i < 3; i++) glow.add(x + roll(-0.3, 0.3), roll(0.5, c.h), c.z + c.halfZ, roll(0.3, 0.8), 1, 0.75, 0.35, 1);
      sound3('car_hit', c);
      if (b.grenade) grenadeBlast(b);
      if (b.pierce) b._cars = c; else bullets.release(b);
      if (c.hp <= 0) blow(c);
    });
  }
  function step(dt, scroll) {
    for (const c of cars) {
      c.t += dt; c.z += scroll; c.hit = Math.max(0, c.hit - dt);
      if (c.state === 'stands') {
        struck(c);
        enemies.each(e => {                                           // the crowd parts round it
          const z = laneZ(e.y), dx = laneX(e.x, e.y) - c.x, room = c.halfX + 0.35;
          if (z < c.z - c.halfZ - 1.6 || z > c.z + c.halfZ || Math.abs(dx) > room) return;
          e.lane = Math.max(-0.95, Math.min(0.95, e.lane + (dx < 0 ? -1 : 1) * 5 * dt / LANE));
        });
        const off = laneX(G.px, playerY()) - c.x;
        if (c.state === 'stands' && c.z + c.halfZ > -0.6 && c.z - c.halfZ < 2.5 && Math.abs(off) < c.halfX + 1.1) {
          loseUnits(RAM_LOSS + Math.floor(G.level / 2) + (c.big ? 2 : 0), G.px, playerY(), 'vehicle'); blow(c, -off);
        }
      } else if (c.state === 'flies') {
        c.vy -= GRAVITY * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.roll += c.spin * dt; c.yaw += c.twist * dt;
        if (c.y <= c.h / 2 && c.vy < 0) {
          sound3('car_land', c); G.shake = Math.max(G.shake, 5);
          for (let i = 0; i < 6; i++) smoke({ x: c.x + roll(-2, 2), y: 0.2, z: c.z + roll(-2, 2), t: 0, life: roll(0.6, 1.2), size: roll(1.2, 2.2), dark: 0.3 });
          Object.assign(c, { state: 'burns', y: c.h / 2, t: 0, roll: Math.round(c.roll / Math.PI) * Math.PI + roll(-0.12, 0.12) });
        }
      }
    }
    cars = cars.filter(c => { if (c.z < GONE) return true; scene.remove(c.spot); return false; });
  }
  return {
    clear() { cars.forEach(c => scene.remove(c.spot)); cars = []; wait = FIRST; },
    update(dt, scroll) { arrive(dt); step(dt, scroll); },
    add, list: () => cars,
    draw() {
      for (const c of cars) {
        const jolt = c.hit * 0.25;
        c.spot.position.set(c.x + roll(-jolt, jolt), c.y, c.z); c.spot.rotation.set(0, c.yaw, 0);
        c.spot.rotateOnWorldAxis(AXIS, c.roll);
        const hurt = c.state === 'stands' ? Math.max(0, 1 - c.hp / c.full - 0.35) / 0.65 : 1;
        if (hurt > 0) for (let i = 0; i < 5; i++) { const f = (G.t * 1.1 + i / 5 + c.full) % 1; glow.add(c.x + Math.sin(i * 9 + G.t * 4) * 0.5, c.y + f * 2.2, c.z + Math.cos(i * 7) * 0.5, 2 * (1 - f * 0.7) * hurt, 1, 0.42, 0.08, 0.6 * (1 - f)); }
        if (c.state === 'flies' && c.t < 0.35) { const k = 1 - c.t / 0.35; glow.add(c.x, 1, c.z, 11 * (1.3 - k * 0.5), 1, 0.5, 0.15, k); glow.add(c.x, 1.2, c.z, 5, 1, 0.95, 0.75, k); }
        if (hurt > 0 && Math.random() < 0.12) smoke({ x: c.x, y: c.y + 0.6, z: c.z, t: 0, life: 1.4, size: 1.5, dark: 0.08 });
        if (c.state === 'stands' && c.hp < c.full) { const { x, z, h, hp, full } = c; ink.street(at => bar(at(x, h + 0.7, z), 62, hp / full, '#ff9a2b')); }
      }
    },
  };
}
const AXIS = new THREE.Vector3(0, 0, 1);
