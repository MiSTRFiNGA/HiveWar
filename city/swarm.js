// The swarm: hundreds of runners, every one its own enemy in the game's rules. This file gives each body its own
// incoming shot, its own stagger and its own fall, keeps them from standing inside each other, and lets them climb
// over the ones in front. Nothing here is a copy that lives or dies with another body.
import { ROAD } from './size.js';
/* global roadHalfWidthAtY, G, CFG, enemies, bullets, playerY, hordeCfg, fx, HORDE_CROWD, damageEnemy */
const LOOKS = ['shambler', 'rotter', 'runner', 'shambler', 'rotter', 'crawler', 'rotter', 'shambler', 'rotter'];
const STRIDE = { runner: 0.6, rotter: 0.72, shambler: 0.66, crawler: 0.42 };       // seconds for one full run cycle
const BODY = 0.62;                       // metres between two runners before they shove
const LYING = 7, SINK = 0.8;             // seconds a fallen body lies there, and how long it takes to sink away
const REACH = 5, FAR = -27;              // the squad shoots at runners this many metres to either side of it, and up to 27 metres up the street
const GRAVITY = 20;
const DOOR = { near: -17, far: -37, share: 0.4, open: 2.4, every: [5, 9], run: 1.5, from: 13 };   // side attacks: where up the street, how many of the new ones, seconds, metres beyond the kerb
// How a weapon's bolts are shared out over the crowd. reach: metres to each side, far: up the street, harm: how much of a bolt lands,
// splash: metres round the one that is hit, hop: chance to jump on to the next body, push: how hard a body is thrown back.
const STYLE = { 0: {}, 1: { reach: 4.5, harm: 0.8, hop: 0.55 }, 2: { reach: 9, far: -13, harm: 2.3, push: 9 }, 3: { reach: 4, harm: 0.42, splash: 1.5, push: 5 }, 8: { reach: 2.6, far: -40, harm: 1.25 } };
const COVER = { 4: 4, 5: 3, 6: 1.3, 10: 1.4, 13: 3 }, COVER_EVERY = 0.12, COVER_FAR = -18;       // runners a second for each soldier; metres up the street
const HARM = 0.45, PANIC = 0.16, BITE = 0.5;          // how much of a bolt goes to the runners, and how much more for each one inside the front; what a runner's bite costs beside the live game's
const FRONT = -10, MOST = 5, LEAST = 2.5;      // the push grows until the front of the crowd stands about 10 metres off, and eases when it gets nearer
const roll = (a, b) => a + Math.random() * (b - a);
const clamp01 = v => Math.max(0, Math.min(1, v));

export function makeSwarm({ laneX, laneZ, M, LANE, shapeOf, muzzles, limits, sound, openings, burst }) {
  let shots = [], fallen = [], dying = null, blast = null, clearing = false, push = 1.5, count = 0, near = 0, room = limits().runners, fresh = null, thrown = 0, wall = null, wallWait = 4, coverWait = 0;

  // ---- who is who ----
  function reborn(e) {                                                // a pooled enemy starts a new life
    if (e) Object.assign(e, { _life: (e._life || 0) + 1, _look: Math.floor(Math.random() * 9973), _was: undefined, _lit: 0, _stag: 0, _up: 0, _due: 0, _hurt: false, _in: 0, _wall: Math.random() < 0.4 });
    return e;
  }
  const lookOf = e => LOOKS[e._look % LOOKS.length];
  // Where a body is really seen: one that comes out of a side street is still on its way to its place on the road.
  const smooth = k => k * k * (3 - 2 * k);
  const spotX = e => { const x = laneX(e.x, e.y); return e._in > 0 ? x + (e._side * (ROAD + DOOR.from) - x) * smooth(e._in) : x; };
  const alive = s => s.e.live && s.e._life === s.life;

  // ---- hits ----
  function flinch(e) {
    e._hurt = true; e._stag = roll(0.16, 0.3); e._lit = 0.06;
    fx(e.x, e.y, '#7a1d14');
    const x = spotX(e), z = laneZ(e.y);
    sound.play('hit', x, z); if (Math.random() < 0.4) sound.play('hurt', x, z);
  }
  function aim(e, dmg, wait, weapon = G.weapon, start = null) {
    e._due += dmg;
    const x = spotX(e), pick = () => muzzles[Math.floor(Math.random() * muzzles.length)] || [0, 0], one = pick(), two = pick();
    const from = start || (Math.abs(one[0] - x) < Math.abs(two[0] - x) ? one : two);                    // the nearer of two soldiers takes the shot
    shots.push({ e, life: e._life, dmg, wait, t: 0, weapon, x0: from[0], z0: start ? from[1] : from[1] - 1 });
  }
  // Every bolt the squad fires also buys shots at the runners in front of it: as much harm as one bolt does to the live game's horde,
  // dealt out one runner at a time, each shot landing in its own moment. Where the squad stands decides who gets shot.
  function salvo() {
    let harm = 0, side = 0, n = 0, weapon = 0;
    const H = hordeCfg(), most = (1 + (Number(H.carry) || 0)) * ((Number(H.hp) || 0.1) + (Number(H.hpLvl) || 0) * (G.level - 1)) * HORDE_CROWD;
    bullets.each(b => {
      if (b._dealt) return; b._dealt = true;
      if (b.grenade || b.aoe || b.pierce || b.burn > 0 || b.poison > 0) return;       // these strike runners themselves
      harm += Math.min(b.dmg, most); side += laneX(b.x, b.y); n++; if (!b.purple) weapon = b.tier;
    });
    if (!n) return;
    const { reach = REACH, far = FAR, harm: share = 1 } = STYLE[weapon] || {}, x = side / n, hit = [];
    enemies.each(e => {
      if (!e.horde || e.mode === 1 || e.hp <= e._due) return;
      const ez = laneZ(e.y), off = Math.abs(spotX(e) - x);
      if (ez > far && (off < reach || ez > FRONT)) hit.push([off * 1.5 - ez * 0.7 + Math.random() * 6, e]);
    });
    hit.sort((a, b) => a[0] - b[0]);
    harm *= (HARM + near * PANIC) * share;
    for (let i = 0; harm > 0 && i < hit.length; i++) { const e = hit[i][1], need = e.hp - e._due; aim(e, need, 0.02 + Math.random() * 0.22, weapon); harm -= need; }
  }

  // A weapon that cuts one narrow line leaves the sides open: the soldiers cover those with their rifles, the nearest runner first.
  function cover(dt) {
    const rate = COVER[G.weapon]; coverWait -= dt;
    if (!rate || coverWait > 0) return;
    coverWait = COVER_EVERY;
    let harm = rate * G.squad * COVER_EVERY * (Number(hordeCfg().hp) || 0.1) * (1 + 0.08 * G.meta.dmg) * soldierTierMult(G.meta.soldierTier) * weaponTierMult(G.meta.weaponTier);
    const near = [];
    enemies.each(e => { if (e.horde && e.mode !== 1 && e.hp > e._due && laneZ(e.y) > COVER_FAR) near.push(e); });
    near.sort((a, b) => b.y - a.y);
    for (let i = 0; harm > 0 && i < near.length; i++) { const need = near[i].hp - near[i]._due; aim(near[i], need, Math.random() * COVER_EVERY, 0); harm -= need; }
  }

  // ---- falls ----
  function fall(e) {
    const x = spotX(e), z = laneZ(e.y), { name, h, yaw } = shapeOf(e), run = Math.min(9, (e.vy || 60) * 0.75 * M);
    const b = { name, h, yaw, x, z, y: e._up || 0, t: 0, wait: 0, run, vx: roll(-0.8, 0.8), vz: 0, vy: 0, turn: 0, pitch: 0, flip: 0, rate: roll(1.5, 2.6), phase: e.t + e._look, leap: false };
    if (clearing) b.wait = roll(0, 1.5);                              // the boss lands: they drop one by one, not all at once
    else if (blast) {                                                 // thrown outward by an explosion
      const dx = x - blast[0], dz = z - blast[1], d = Math.hypot(dx, dz) || 1, k = roll(4, 9);
      b.vx = dx / d * k; b.vz = dz / d * k - 1; b.vy = roll(4, 9); b.flip = roll(-7, 7); b.wait = 0; b.turn = roll(-5, 5);
    } else if (thrown && e.hp <= 0) { b.vz = -roll(0.5, 1) * thrown; b.vx = roll(-3, 3); b.vy = roll(2, 5); b.flip = roll(-6, 2); b.turn = roll(-5, 5); }
    else if (e.horde && e.hp > 0) { b.wait = roll(0.5, 0.8); b.leap = true; }      // it got through: it runs on and throws itself at the squad
    else switch (e._look % 4) {
      case 0: b.vz = roll(-5, -2); break;                             // knocked back off its feet
      case 1: b.vz = run * roll(0.5, 0.9); b.rate *= 1.2; break;      // goes down running and slides
      case 2: b.vz = run * 0.2; b.turn = roll(-8, 8); break;          // spun round by the hit
      default: b.vz = roll(-1, 1.5); b.vx *= 3;                       // folds up sideways
    }
    fallen.push(b);
    if (b.leap) sound.play('snarl', x, z); else { sound.play('hit', x, z); sound.play('die', x, z); }
    const over = fallen.length - limits().bodies;                     // too many lying about: the oldest sink sooner
    for (let i = 0, n = 0; n < over && i < fallen.length; i++) if (fallen[i].t < LYING - SINK && !fallen[i].wait) { fallen[i].t = LYING - SINK; n++; }
  }

  // ---- every frame ----
  function moveShots(dt) {
    const landed = [];
    shots = shots.filter(s => {
      if (!alive(s)) return false;
      if (s.wait > 0) { s.wait -= dt; return true; }
      s.t += dt;
      const far = Math.max(2, s.z0 - laneZ(s.e.y));
      if ((s.f = s.t * 95 / far) < 1) return true;
      landed.push(s);
      return false;
    });
    for (const s of landed) if (alive(s)) strike(s);
  }
  function strike(s) {
    const { splash = 0, hop = 0, push: shoved = 0 } = STYLE[s.weapon] || {}, x = spotX(s.e), z = laneZ(s.e.y), next = [];
    if (splash || hop) enemies.each(e => { if (e === s.e || !e.horde || e.mode === 1 || e.hp <= 0) return; const d = Math.hypot(spotX(e) - x, laneZ(e.y) - z); if (d < (splash || 2.6)) next.push([d, e]); });
    const hurt = (e, dmg) => { thrown = shoved; try { damageEnemy(e, dmg, e.x, e.y); } finally { thrown = 0; } };
    { s.e._due = Math.max(0, s.e._due - s.dmg); hurt(s.e, s.dmg); }
    if (splash) { burst(x, z); for (const [, e] of next) if (e.live) hurt(e, s.dmg); }
    else if (hop && next.length && Math.random() < hop) { const e = next.sort((a, b) => a[0] - b[0])[0][1]; aim(e, Math.max(0.01, e.hp - e._due), 0, s.weapon, [x, z]); }
  }
  function shove(dt) {                                                // runners keep apart, and climb where it gets too tight
    const cells = new Map(), all = [];
    enemies.each(e => {
      if (e._in > 0) { e._in = Math.max(0, e._in - dt / DOOR.run); return; }
      if (!e.horde || e.mode === 1) return;
      const z = laneZ(e.y);
      if (e._stag > 0) { e._stag -= dt; e.y -= e.vy * 0.6 * dt; }
      const sprint = z < -9 ? 1.6 + Math.min(1, (-z - 9) / 12) * 4.2 : 1.6;      // metres a second on top of the game's own pace
      if (!(e._stag > 0)) e.y += sprint * (0.8 + (e._look % 7) * 0.07) * dt / M;
      if (z < -44) return;
      const o = { e, x: laneX(e.x, e.y), z, px: 0, pz: 0, under: 0 }, key = Math.floor(o.x / BODY) * 4096 + Math.floor(z / BODY);
      all.push(o);
      const c = cells.get(key); if (c) c.push(o); else cells.set(key, [o]);
    });
    for (const o of all) {
      const cx = Math.floor(o.x / BODY), cz = Math.floor(o.z / BODY);
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of cells.get((cx + i) * 4096 + cz + j) || []) {
        if (q === o) continue;
        const dx = o.x - q.x, dz = o.z - q.z, d = Math.hypot(dx, dz);
        if (d >= BODY) continue;
        const k = (BODY - d) / (d || 1) * 0.5;
        o.px += dx * k + (d ? 0 : 0.05); o.pz += dz * k;
        if (dz < 0 || (dz === 0 && o.e._pi > q.e._pi)) o.under++;
      }
      const most = 3.4 * dt, px = Math.max(-most, Math.min(most, o.px)), pz = Math.max(-most, Math.min(most * 0.4, o.pz));
      o.e.lane = Math.max(-0.95, Math.min(0.95, o.e.lane + px / LANE)); o.e.y += pz / M;
      const high = Math.min(1.5, Math.max(0, o.under - 1) * 0.42);
      o.e._up += (high - o.e._up) * Math.min(1, dt * 5);
    }
  }
  function moveFallen(dt, scroll) {
    fallen = fallen.filter(b => {
      if (b.wait > 0) {                                               // still on its feet
        b.wait -= dt; b.z += b.run * dt;
        if (b.leap) { b.x += (laneX(G.px, playerY()) - b.x) * Math.min(1, dt * 2.2); b.y = Math.max(b.y, Math.sin(clamp01(1 - b.wait * 2.2) * Math.PI) * 0.9); if (b.z > -1) b.wait = 0; }
        if (b.wait <= 0) { b.wait = 0; b.vz = b.leap ? roll(-6, -3) : roll(-2, b.run * 0.7); b.turn = roll(-4, 4); }
        return true;
      }
      b.t += dt;
      if (!b.down && b.t > 0.55 / b.rate * 1.6 && b.y <= 0.01) { b.down = true; sound.play('fall', b.x, b.z); }
      b.vy -= GRAVITY * dt; b.y += b.vy * dt;
      if (b.y <= 0) { b.y = 0; b.vy = 0; b.flip = 0; b.pitch *= Math.exp(-dt * 9); const drag = Math.exp(-dt * 3.4); b.vx *= drag; b.vz *= drag; b.turn *= drag; }
      b.x += b.vx * dt; b.z += b.vz * dt + scroll; b.yaw += b.turn * dt; b.pitch += b.flip * dt;
      return b.t < LYING && b.z < 14;
    });
  }

  // Some of the new ones do not come from the top: they pour out of a side street, or over the wall where there is none.
  function sideways(dt, made) {
    let doors = openings().filter(z => z > DOOR.far && z < DOOR.near).flatMap(z => [{ side: -1, z }, { side: 1, z }]);
    if (!openings().length) {
      if (wall) { wall.t -= dt; wall.z += CFG.scrollSpd * M * dt; if (wall.t <= 0 || wall.z > DOOR.near) wall = null; }
      else if ((wallWait -= dt) <= 0) { wallWait = roll(...DOOR.every); wall = { side: Math.random() < 0.5 ? -1 : 1, z: roll(DOOR.far, DOOR.near - 9), t: DOOR.open }; }
      doors = wall ? [wall] : [];
    }
    if (!doors.length) return;
    for (const e of made) {
      if (!e.live || e.mode === 1 || Math.random() > DOOR.share) continue;
      const d = doors[Math.floor(Math.random() * doors.length)];
      Object.assign(e, { _side: d.side, _in: roll(0.85, 1), _climbs: d === wall, y: playerY() + (d.z + roll(-3.5, 3.5)) / M });
      e.lane = e.lane0 = d.side * roll(0.1, 0.92); e.x = CFG.W / 2 + e.lane * roadHalfWidthAtY(e.y);
    }
  }

  // The ones about to reach the squad snarl; now and then one far off screams. The roar follows the crowd.
  function voices(dt) {
    let nearest = -60, one = null; count = near = 0;
    enemies.each(e => { if (!e.horde) return; const z = laneZ(e.y); count++; if (z > FRONT) near++; if (z > nearest) { nearest = z; one = e; } });
    if (one && nearest > -14 && Math.random() < dt * 3) sound.play('snarl', laneX(one.x, one.y), nearest);
    if (count > 40 && Math.random() < dt * 0.4) sound.play('scream', roll(-8, 8), -24);
    push = Math.max(LEAST, Math.min(MOST, push + dt * (near < 5 ? 0.6 : near > 24 ? -0.6 : 0)));
    room += Math.max(-25 * dt, Math.min(60 * dt, limits().runners - room));      // a lighter setting thins the street slowly
    sound.tick(dt, count, nearest);
  }

  // ---- hooks into the game's rules ----
  const { alloc, release } = enemies, newBolt = bullets.alloc;
  bullets.alloc = () => { const b = newBolt(); if (b) { b._dealt = false; b._cars = null; } return b; };
  enemies.alloc = () => { const e = reborn(alloc()); if (e && fresh) fresh.push(e); return e; };
  enemies.release = e => { if (e.live && dying && dying.x === e.x && dying.y === e.y) fall(e); dying = null; release(e); };
  const hook = (name, make) => { window[name] = make(window[name]); };
  hook('gore', old => (x, y, kind) => { dying = { x, y }; return old(x, y, kind); });
  hook('aoe', old => (x, y, r, dmg) => { blast = [laneX(x, y), laneZ(y)]; try { return old(x, y, r, dmg); } finally { blast = null; } });
  hook('clearHorde', old => () => { clearing = true; shots = []; try { return old(); } finally { clearing = false; } });
  // Most runners take a first hit and stagger on; the shot that ends them comes a moment later.
  hook('damageEnemy', old => (e, dmg, x, y) => {
    if (e.horde && !blast && !e._hurt && dmg >= e.hp && e.hp > 0 && e._look % 5 < 3) { flinch(e); e._due = 0; aim(e, e.hp, roll(0.05, 0.24)); return undefined; }
    return e.horde ? sound.hush(() => old(e, dmg, x, y)) : old(e, dmg, x, y);
  });
  hook('update', old => dt => {
    old(dt);
    if (G.paused || (G.state !== 'play' && G.state !== 'boss')) { sound.tick(0, 0, -60); return; }
    salvo(); cover(dt); moveShots(dt); shove(dt);
    moveFallen(dt, G.boss && G.boss.landed ? 0 : CFG.scrollSpd * M * dt);
    voices(dt);
  });
  // More bodies when the squad is winning, fewer when it is not. What a kill pays goes down as the bodies go up, so a level pays the same.
  hook('hordeCfg', old => () => {
    const H = old(), k = push * Math.max(0.05, Math.min(1, (room - count) / 150));      // a full street slows the stream, it never cuts it off
    return { ...H, rate: H.rate.map(r => r * k), perSoldier: H.perSoldier * k, maxRate: H.maxRate * k,
      creditEvery: Math.round(H.creditEvery * push), recruitEvery: H.recruitEvery * push * 0.4, pickup: H.pickup / push, bite: H.bite * BITE / push };
  });
  hook('spawnWave', old => dt => { const made = fresh = []; try { old(dt); } finally { fresh = null; } sideways(dt, made); });
  hook('levelStart', old => (...a) => { push = 1.5; wall = null; shots = []; fallen = []; return old(...a); });

  return {
    lookOf,
    stride: name => STRIDE[name] || 0.7,
    // Out of range they still pour in: some along the walls, some down them. By the time a shot can reach them they run where the game has them.
    entry(e, x, z) {
      if (e._in > 0) { const s = smooth(e._in); return { x: spotX(e), y: e._climbs ? 3.4 * s + Math.sin(e._in * Math.PI) * 1.4 : 0, yaw: -e._side * Math.min(1, e._in * 2.5) * 1.35, pitch: 0.2 }; }
      const k = clamp01((-z - 33) / 13); if (!k || !e.horde) return null;
      const side = e._look % 2 ? 1 : -1, s = k * k * (3 - 2 * k);
      return { x: x + (side * 10.8 - x) * s, y: e._wall ? 6.5 * k * k : 0, yaw: -side * s * 1.1, pitch: e._wall ? 0.7 * s : 0 };
    },
    shots: fn => { for (const s of shots) if (!(s.wait > 0) && s.f < 1) fn(s, spotX(s.e), laneZ(s.e.y)); },
    fallen: fn => fallen.forEach(b => fn(b, Math.max(0, b.t - LYING + SINK) * 0.8)),
    info: () => ({ runners: count, push: +push.toFixed(2), fallen: fallen.length, shots: shots.length }),
  };
}
