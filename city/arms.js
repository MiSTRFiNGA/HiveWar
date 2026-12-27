// The fourteen weapons as they are seen and as they fight in the street: each has its own shot, and those that need more than the game's
// plain bolt (the nova's pull, the toxin's cloud) have their rule here. How a bolt is shared out over the crowd is in swarm.js (STYLE).
/* global G, WEAPONS, enemies, bullets, playerY, roadHalfWidthAtY, damageEnemy, queueBlast, boom, CFG */
const GUN_Y = 1.36, TAU = Math.PI * 2, REACH = -34;
const C = { fire: [1, 0.5, 0.12], amber: [1, 0.72, 0.3], blue: [0.15, 0.55, 1], ice: [0.45, 0.85, 1], violet: [0.68, 0.28, 1], lava: [1, 0.33, 0.05], sun: [1, 0.85, 0.35],
  teal: [0.1, 1, 0.8], red: [1, 0.22, 0.1], acid: [0.42, 1, 0.12], purple: [0.75, 0.3, 1] };
const WELL = { time: 0.6, reach: 4.2, pull: 7, wide: 1.45 };          // the nova: seconds of pull, metres it reaches, metres a second, how much wider the blast is
const CLOUD = { time: 3.6, wide: 2.7, bite: 0.16 };                   // the toxin: seconds it hangs, metres to each side, seconds between two bites
const roll = (a, b) => a + Math.random() * (b - a);

export function makeArms({ lines, glow, smoke, sound, laneX, laneZ, M, muzzles, LANE }) {
  let wells = [], clouds = [], trails = [];
  const spot = (x, z) => { const y = playerY() + z / M; return [CFG.W / 2 + x / LANE * roadHalfWidthAtY(y), y]; };
  const puff = (x, y, z, size, dark, life = 0.7) => smoke({ x, y, z, t: 0, life, size, dark });

  // ---- one flying shot of each weapon: x, z where it is, k = how thin to draw it, seen from beside the squad ----
  const SHOT = {
    0: (x, z, k) => lines.add(x, GUN_Y, z + 1.1, x, GUN_Y, z - 1.1, 0.1 * k, C.amber),
    1: (x, z, k) => { const r = 0.24 * Math.cos(z * 0.9), q = 0.24 * Math.cos((z - 1) * 0.9); for (const s of [1, -1]) lines.add(x + r * s, GUN_Y, z + 0.6, x + q * s, GUN_Y, z - 0.6, 0.14 * k, C.blue); glow.add(x, GUN_Y, z, 1.2 * k, ...C.blue, 0.55); },
    2: (x, z, k) => { lines.add(x, GUN_Y, z + 0.5, x, GUN_Y, z - 0.45, 0.09 * k, C.violet); glow.add(x, GUN_Y, z, 0.6 * k, ...C.violet, 0.6); },
    3: (x, z, k, t) => { const b = 1 + 0.15 * Math.sin(t * 40 + x); glow.add(x, GUN_Y, z, 2.3 * b * k, ...C.lava, 0.75); glow.add(x, GUN_Y, z, 1.15 * b * k, 1, 0.75, 0.3, 1); for (let i = 1; i < 4; i++) glow.add(x + roll(-0.1, 0.1), GUN_Y - i * 0.06, z + i * 0.5, (1.1 - i * 0.24) * k, ...C.lava, 0.6 - i * 0.13); },
    4: (x, z, k, t) => { lines.add(x, GUN_Y, -1, x, GUN_Y, z, 1.15 * k, C.sun, 0.9); lines.add(x, GUN_Y, -1, x, GUN_Y, z, 0.4 * k, [1, 1, 1], 1);
      glow.add(x, GUN_Y, z, 6 * k, ...C.sun, 0.8); glow.add(x, GUN_Y, z, 2.6 * k, 1, 1, 1, 1); glow.add(x, 0.1, z, 9, ...C.sun, 0.3);
      for (let i = 0; i < 3; i++) lines.bolt(x, GUN_Y, z * i / 3 - 1, x + Math.sin(t * 30 + i) * 0.6, GUN_Y, z * (i + 1) / 3, 0.07 * k, C.ice, 0.8, 0.8); },
    5: (x, z, k, t, b) => { const age = 1 - b.life / (WEAPONS[5].life || 0.42), s = (0.7 + age * 3.1) * (0.6 + 0.4 * k), y = GUN_Y + age * 0.7;
      glow.add(x + roll(-0.15, 0.15), y, z, s, 1, 0.55 - age * 0.32, 0.12 * (1 - age), 0.62 * (1 - age * 0.55)); if (age < 0.35) glow.add(x, GUN_Y, z, s * 0.6, 0.5, 0.7, 1, 0.5); if (age > 0.8 && Math.random() < 0.06) puff(x, y + 0.5, z, 1.5, 0.06, 0.9); },
    6: (x, z, k, t) => { const tail = Math.min(-0.6, z + 15); lines.add(x, GUN_Y, tail, x, GUN_Y, z, 0.2 * k, C.ice); lines.add(x, GUN_Y, tail, x, GUN_Y, z, 0.75 * k, C.blue, 0.35, 0);
      for (let i = 0; i < 12; i++) { const f = i / 12, a = f * 20 + t * 14, g = a + 1.67, r = 0.36 * k, l = (z - tail) / 12; lines.add(x + Math.cos(a) * r, GUN_Y + Math.sin(a) * r, tail + i * l, x + Math.cos(g) * r, GUN_Y + Math.sin(g) * r, tail + (i + 1) * l, 0.06 * k, C.ice, 0.9); } glow.add(x, GUN_Y, z, 1.8 * k, ...C.ice, 1); },
    7: (x, z, k) => { rocket(x, z, k, 1, C.fire); if (Math.random() < 0.8) puff(x, GUN_Y, z + 1.3, 0.75, 0.32, 0.8); },
    8: (x, z, k) => { for (let i = 0; i < 3; i++) lines.add(x, GUN_Y, z + i * 0.85, x, GUN_Y, z + i * 0.85 - 0.6, 0.15 * k, C.teal); glow.add(x, GUN_Y, z - 0.4, 1 * k, ...C.teal, 0.8); },
    9: (x, z, k) => { rocket(x, z, k, 0.55, C.red); if (Math.random() < 0.6) puff(x, GUN_Y, z + 0.7, 0.4, 0.4, 0.6); },
    10: () => {},                                                      // the laser is one steady beam, drawn below
    11: () => {},
    12: (x, z, k, t) => { glow.add(x, GUN_Y, z, 3 * k, ...C.sun, 0.55); glow.add(x, GUN_Y, z, 0.9 * k, 0.05, 0.02, 0.1, 1); for (let i = 0; i < 6; i++) { const a = t * 9 + i * TAU / 6, r = 0.62 * k; lines.add(x + Math.cos(a) * r, GUN_Y + Math.sin(a) * r, z, x + Math.cos(a - 0.9) * r, GUN_Y + Math.sin(a - 0.9) * r, z + 0.35, 0.09 * k, C.sun); } },
    13: (x, z, k) => { lines.add(x, GUN_Y, z + 0.9, x, GUN_Y, z - 0.5, 0.13 * k, C.acid); glow.add(x, GUN_Y, z, 1.3 * k, ...C.acid, 0.7); if (Math.random() < 0.5) glow.add(x + roll(-0.2, 0.2), roll(0.2, 1), z + roll(0.5, 1.8), 0.4, ...C.acid, 0.7); },
  };
  function rocket(x, z, k, size, color) {
    lines.add(x, GUN_Y, z + 0.5 * size, x, GUN_Y, z - 0.7 * size, 0.16 * size * k, [0.75, 0.78, 0.8], 1, 0.6);
    lines.add(x, GUN_Y, z + (0.5 + roll(1.4, 2.2)) * size, x, GUN_Y, z + 0.35 * size, 0.24 * size * k, color); glow.add(x, GUN_Y, z + 0.7 * size, 2.2 * size * k, ...color, 0.9); glow.add(x, 0.1, z, 4 * size, ...color, 0.25);
  }
  // The shot a runner is due: the same weapon, lighter, because there are many of them.
  const TRACER = { 0: [C.amber, 0.055, 1.6], 1: [C.blue, 0.09, 0.9], 2: [C.violet, 0.07, 0.6], 3: [C.lava, 0.16, 0.7], 8: [C.teal, 0.08, 1.1] };

  function beam(k) {                                                   // the breach laser: from every front rifle into one line
    const x = laneX(G.px, playerY()), flick = 0.85 + Math.random() * 0.3, far = G.boss ? Math.min(-6, laneZ(G.boss.y + 130)) : REACH;
    for (const [mx, mz] of muzzles.slice(0, 7)) lines.add(mx, GUN_Y, mz - 1, x, GUN_Y, -4.5, 0.07 * k, C.blue, 0.9);
    lines.add(x, GUN_Y, -4.3, x, GUN_Y, far, 0.2 * flick * k, C.ice); lines.add(x, GUN_Y, -4.3, x, GUN_Y, far, 0.85 * flick * k, C.blue, 0.4, 0);
    glow.add(x, GUN_Y, -4.5, 2 * flick * k, ...C.ice, 0.9); glow.add(x, GUN_Y, far, 2.6 * flick, ...C.ice, 0.9);
    for (let i = 0; i < 5; i++) { const z = roll(-6, far); lines.add(x, GUN_Y, z, x + roll(-0.9, 0.9), roll(0.4, 2.4), z + roll(-0.6, 0.6), 0.05, C.ice, 0.9); }
  }

  return {
    clear() { wells = []; clouds = []; trails = []; },
    // The nova does not burst at once: it hangs, drags the crowd into itself, then goes.
    pull(b) { wells.push({ x: laneX(b.x, b.y), z: laneZ(b.y), t: 0, aoe: b.aoe, dmg: b.dmg, seen: new Set() }); sound.play('nova_pull', laneX(b.x, b.y), laneZ(b.y)); },
    update(dt, scroll) {
      wells = wells.filter(w => {
        w.t += dt; w.z += scroll;
        enemies.each(e => {
          if (e.mode === 1) return;
          const dx = w.x - laneX(e.x, e.y), dz = w.z - laneZ(e.y), d = Math.hypot(dx, dz), hold = e.horde ? 1 : 0.25;
          if (d > WELL.reach || d < 0.4) return;
          e.lane = Math.max(-0.95, Math.min(0.95, e.lane + dx / d * WELL.pull * hold * dt / LANE)); e.y += dz / d * WELL.pull * hold * dt / M;
        });
        if (w.t < WELL.time) return true;
        const [x, y] = spot(w.x, w.z); boom(x, y, 1.9); queueBlast(x, y, w.aoe * WELL.wide, w.dmg); G.shake = Math.max(G.shake, 8); sound.play('nova_blast', w.x, w.z);
        trails.push({ kind: 'ring', x: w.x, z: w.z, t: 0, life: 0.45 });
        return false;
      });
      bullets.each(b => {                                              // a dart breaks open on the first body it meets
        if (b.tier !== 13 || b.purple || !(b.poison > 0)) return;
        const x = laneX(b.x, b.y), z = laneZ(b.y); let met = z < -26;
        if (!met) enemies.each(e => { if (!met && e.mode !== 1 && Math.abs(laneX(e.x, e.y) - x) < 0.9 && Math.abs(laneZ(e.y) - z) < 0.9) met = true; });
        if (!met) return;
        clouds.push({ x, z, t: 0, next: 0, dmg: b.dmg }); sound.play('toxin_cloud', x, z); bullets.release(b);
      });
      if (clouds.length > 14) clouds = clouds.slice(-14);
      clouds = clouds.filter(c => {
        c.t += dt; c.z += scroll; c.next -= dt;
        if (c.next <= 0) {
          c.next = CLOUD.bite;
          enemies.each(e => { if (e.mode === 1) return; const dx = laneX(e.x, e.y) - c.x, dz = laneZ(e.y) - c.z; if (dx * dx + dz * dz < CLOUD.wide * CLOUD.wide) damageEnemy(e, c.dmg * CLOUD.bite * 1.6, e.x, e.y); });
        }
        return c.t < CLOUD.time && c.z < 6;
      });
      trails = trails.filter(t => (t.t += dt, t.z += scroll, t.t < t.life));
    },
    draw(zoom, firing) {
      const k = 1 - 0.55 * zoom, t = G.t, w = G.weapon;
      bullets.each(b => {
        const x = laneX(b.x, b.y), z = laneZ(b.y);
        if (z < -56 || (!b.vis && !b.grenade)) return;
        if (b.purple) { lines.add(x, 2.2, z + 0.8, x, 1.6, z - 0.6, 0.1 * k, C.purple); return; }
        if (b.grenade && !b.rocketArt) { rocket(x, z, k, 1.5, C.fire); return; }                  // a tank's shell
        (SHOT[b.tier] || SHOT[0])(x, z, k, t, b);
      });
      if (w === 10 && firing) beam(k);
      if (w === 4 && G.ionCharge > 0) {                                // the ion cannon gathers light before it lets go
        const x = laneX(G.px, playerY()), q = G.ionCharge * G.ionCharge;
        glow.add(x, 2.1, -2, (0.6 + 4 * q) * k, ...C.sun, 0.75); glow.add(x, 2.1, -2, (0.2 + 1.6 * q) * k, 1, 1, 1, 1);
        for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + t * 3, f = 1 - ((t * 1.6 + i * 0.3) % 1), r = 0.5 + f * 2.4; lines.add(x + Math.cos(a) * r, 2.1 + Math.sin(a) * r * 0.7, -2, x + Math.cos(a) * r * 0.7, 2.1 + Math.sin(a) * r * 0.5, -2, 0.05, C.sun, q); }
      }
      for (const o of wells) { const f = o.t / WELL.time; glow.add(o.x, 1.4, o.z, 6.5 * (1 - f * 0.6), ...C.sun, 0.5); glow.add(o.x, 1.4, o.z, 1.2 + f, 1, 1, 0.9, 1);
        for (let i = 0; i < 14; i++) { const a = i * TAU / 14 + f * 7, r = WELL.reach * (1 - (f * 1.3 + i * 0.13) % 1), n = a + 0.35; lines.add(o.x + Math.cos(a) * r, 0.7, o.z + Math.sin(a) * r, o.x + Math.cos(n) * r * 0.75, 1.1, o.z + Math.sin(n) * r * 0.75, 0.1, C.sun, 0.9); } }
      for (const o of trails) { const f = o.t / o.life, r = 1 + f * 7, a = 1 - f; for (let i = 0; i < 24; i++) { const p = i * TAU / 24, q = p + TAU / 24; lines.add(o.x + Math.cos(p) * r, 0.5, o.z + Math.sin(p) * r, o.x + Math.cos(q) * r, 0.5, o.z + Math.sin(q) * r, 0.35 * a, C.sun, a); } }
      for (const o of clouds) { const a = Math.min(1, o.t * 4, (CLOUD.time - o.t) * 1.5);
        for (let i = 0; i < 9; i++) { const p = i * 2.4 + t * 0.5, r = CLOUD.wide * Math.sqrt(i / 9) * 0.85; glow.add(o.x + Math.cos(p) * r, 0.5 + 0.35 * Math.sin(t * 2 + i), o.z + Math.sin(p) * r, 2.4, 0.2, 0.62, 0.06, 0.3 * a); }
        for (let i = 0; i < 4; i++) { const f = (t * 0.9 + i / 4) % 1, p = i * 1.9 + Math.floor(t * 0.9 + i / 4) * 2.3; glow.add(o.x + Math.cos(p) * 1.6, 0.3 + f * 1.4, o.z + Math.sin(p) * 1.6, 0.3, ...C.acid, a * (1 - f)); } }
    },
    tracer(weapon, x0, z0, x, z, f, k) {
      const [color, wide, long] = TRACER[weapon] || [this.color(), 0.07, 1], dx = x - x0, dz = z - z0, d = Math.hypot(dx, dz) || 1, px = x0 + dx * f, pz = z0 + dz * f;
      lines.add(px - dx / d * long, GUN_Y, pz - dz / d * long, px, GUN_Y, pz, wide * k, color);
    },
    lightning(x0, z0, x1, z1, a) { lines.bolt(x0, 1.3, z0, x1, 1, z1, 0.14, C.violet, a, 0.45); glow.add(x1, 1, z1, 1.6, ...C.violet, a * 0.8); },
    color: () => (TRACER[G.weapon] || [[C.amber, C.blue, C.violet, C.lava, C.sun, C.fire, C.ice, C.fire, C.teal, C.red, C.ice, C.violet, C.sun, C.acid][G.weapon] || C.amber])[0],
  };
}
