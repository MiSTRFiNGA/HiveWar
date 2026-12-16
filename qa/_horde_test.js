// Horde pacing check (Eric 2026-12-14: "I don't see hardly any enemies coming at me").
// Runs a simple aiming bot headless through the first levels (takes good gates, otherwise lines up
// its fire on the nearest enemy, like a player would) and measures how full the lane is: seconds to the first enemy, enemies alive on average and at peak, and whether the bot
// survives. Run: python regen_extract.py && node qa/_horde_test.js [levels]
'use strict';
process.env.HARNESS_LIB = '1';
const H = require('../_headless_harness.js');

const LEVELS = Number(process.argv[2]) || 3;
const DT = 1 / 30;
// What "the lane is full" means, per level 1..3 (the reference ad: a carpet of enemies at all times).
const WANT = { firstEnemyS: 3, meanAlive: 22, peakAlive: 35 };

// The bot: a good gate in reach wins; otherwise aim at the enemy closest to the squad.
function steer() {
  const G = H.G, py = H.playerY();
  let tx = G.px, best = null;
  for (const g of H.gates) {
    if (!g.live || g.spent || g.y + g.h < py - 420 || g.y > py) continue;
    const good = (g.kind === 'add' && g.val > 0) || (g.kind === 'mul' && g.val > 1);
    if (good && (!best || g.y > best.y)) best = g;
  }
  if (best) { const r = H.gateRect(best); tx = r.x + r.w / 2; }
  else {
    let near = null;
    H.enemies.each(e => { if (e.y > 250 && e.y < py && (!near || e.y > near.y)) near = e; });
    if (near) tx = near.x;
  }
  G.px += Math.sign(tx - G.px) * Math.min(Math.abs(tx - G.px), 420 * DT);
}
function screens() {
  const st = H.state;
  if (st === 'perk') { H.pickPerkForce(); H.G.state = H.G.boss ? 'boss' : 'play'; }
  else if (st === 'debrief') H.G.state = 'shop';
  else if (st === 'shop') {             // the same buying policy as the game's telemetry bot
    for (let buys = 0; buys < 32; buys++) {
      const pick = ['squad', 'dmg', 'soldierTier', 'weaponTier'].map(k => H.SHOP.find(it => it.k === k))
        .find(it => it && H.G.meta[it.k] < it.max && H.G.credits >= H.shopPrice(it));
      if (!pick) break;
      H.G.credits -= H.shopPrice(pick); H.G.meta[pick.k]++;
    }
    H.levelStart();
  }
}
H.startRun('campaign');
const stats = {}, reachedBoss = {};
let level = H.G.level, firstAt = null, samples = 0, sum = 0, peak = 0, t = 0;
function close(outcome) {
  stats[level] = { firstEnemyS: firstAt, meanAlive: samples ? sum / samples : 0, peakAlive: peak, outcome, seconds: t };
  firstAt = null; samples = 0; sum = 0; peak = 0; t = 0;
}
for (let step = 0; step < 30 * 60 * 25; step++) {
  screens();
  if (H.state === 'play' || H.state === 'boss') steer();
  // The boss fight is not what this measures (its latching minions beat this simple bot with or without
  // the horde), so the bot is invincible there and the run carries on into the next level.
  globalThis.FORGE_DBG.invincible = H.state === 'boss';
  if (H.state === 'boss' && !reachedBoss[level]) reachedBoss[level] = H.G.squad;
  H.update(DT);
  if (H.state === 'debrief' || H.state === 'shop') { if (samples && !stats[level]) close('cleared'); }
  if (H.state === 'dead') { if (process.env.HORDE_TRACE) console.log('  died:', H.G.lastDeathCause); close('dead'); break; }
  if (H.state === 'win') break;
  if (H.G.level !== level) { level = H.G.level; if (level > LEVELS) break; }
  if (H.state === 'play' || H.state === 'boss') {
    t += DT;
    const n = H.enemies.count();
    if (firstAt === null && n > 0) firstAt = t;
    samples++; sum += n; peak = Math.max(peak, n);
    if (process.env.HORDE_TRACE && Math.floor(t) !== Math.floor(t - DT) && Math.floor(t) % (H.state === 'boss' ? 1 : 5) === 0)
      { let latched = 0, horde = 0; H.enemies.each(e => { if (e.mode === 2) latched++; if (e.horde) horde++; });
      console.log(`  L${level} ${Math.floor(t)}s ${H.state} squad ${H.G.squad} alive ${n} (horde ${horde}, latched ${latched}) kills ${H.G.kills} weapon ${H.G.weapon}`); }
  }
}
let ok = true;
for (let L = 1; L <= LEVELS; L++) {
  const s = stats[L];
  if (!s) { console.log(`L${L}: not reached`); ok = false; continue; }
  const pass = s.firstEnemyS !== null && s.firstEnemyS <= WANT.firstEnemyS && s.meanAlive >= WANT.meanAlive &&
    s.peakAlive >= WANT.peakAlive && s.outcome === 'cleared' && reachedBoss[L] > 0;
  ok = ok && pass;
  console.log(`L${L}: ${pass ? 'PASS' : 'FAIL'} first enemy ${s.firstEnemyS === null ? '-' : s.firstEnemyS.toFixed(1) + 's'}` +
    `, alive mean ${s.meanAlive.toFixed(1)} peak ${s.peakAlive}, squad at the boss ${reachedBoss[L] || 0}, ${s.outcome} after ${s.seconds.toFixed(0)}s`);
}
console.log(ok ? 'HORDE OK' : 'HORDE FAIL');
process.exit(ok ? 0 : 1);
