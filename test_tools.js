// ============================================================================
// TEST TOOLS: give weapons and power-ups with on/off switches, and drop anything into the level from one screen.
// Opened by the QuestPad row "Open the SPAWN TOOL" in the headset, or F4 / the ✚ button (above FORGE's) on a
// computer or phone. It needs FORGE on the page, so a build without FORGE has no test tools either.
//   HiveTest.give(weapons, powerUps)  bit masks from the QuestPad "Give" rows, every frame (quest.js)
//   HiveTest.open(true|false)         the spawn screen
//   HiveTest.drop.weapon(i) .squad(n) .orbs(kind, n) .tank() .roller(armoured) .enemy(kind, n) .boss(queen, look)
// The squad carries one gun, so when several weapons are on, the one switched on last is in hand. Switching
// everything off gives back what you had.
// ============================================================================
(function testTools() {
  'use strict';
  if (!document.getElementById('forgeBtn')) {        // FORGE loads its saved pictures first, then adds its button
    const wait = new MutationObserver(() => { if (document.getElementById('forgeBtn')) { wait.disconnect(); testTools(); } });
    wait.observe(document.body, { childList: true });
    return;
  }

  const GATE_H = 46, GATE_NEED = 20, DROP_Y = HORIZON_Y + 40, ORBS = 12, TANK_SECONDS = 8;
  const inRun = () => G.state === 'play' || G.state === 'boss';

  // ---------- give: on/off ----------
  const pad = { weapons: 0, perks: 0 };              // what the QuestPad rows say
  let worn = [], kept = null;                        // weapons that are on, oldest first; the gun from before
  const perksOn = new Map();                         // power-up -> the rank you had before
  function setWeapon(i, on) { worn = worn.filter(w => w !== i); if (on) worn = [...worn, i]; }
  function setPerk(name, on) {
    if (on && !perksOn.has(name)) perksOn.set(name, G.perks[name] || 0);
    else if (!on && perksOn.has(name)) {
      const before = perksOn.get(name); perksOn.delete(name);
      if (before) G.perks[name] = before; else delete G.perks[name];
    }
  }
  const eachChange = (was, now, count, fn) => { for (let i = 0; i < count; i++) if (((was ^ now) >> i) & 1) fn(i, !!((now >> i) & 1)); };
  function applyGive() {
    if (!inRun()) return;
    if (worn.length) { if (kept === null) kept = G.weapon; G.weapon = worn[worn.length - 1]; }
    else if (kept !== null) { G.weapon = kept; kept = null; }
    for (const name of perksOn.keys()) G.perks[name] = BAL.perks.maxRank;
  }
  function give(weapons, perks) {
    if (weapons !== pad.weapons || perks !== pad.perks) {
      eachChange(pad.weapons, weapons, WEAPONS.length, setWeapon);
      eachChange(pad.perks, perks, PERKS.length, (i, on) => setPerk(PERKS[i], on));
      pad.weapons = weapons; pad.perks = perks;
      if (isOpen()) draw();
    }
    applyGive();
  }

  // ---------- drop ----------
  let onlyMine = false, heldT = 0;
  const wave = spawnWave, walls = spawnGatePair;     // the level's own spawns, silenced by "Only my drops"
  spawnWave = function testWave(dt) { if (onlyMine) { G.levelT = heldT; G.rollT = 5; } else wave(dt); };
  spawnGatePair = function testWalls() { if (!onlyMine) walls(); };
  const pass = gatePass, tanks = vehicleUpdate;
  // A dropped gun is yours at any level (the game would swap it for one this level allows).
  gatePass = function testPass(g) { const spent = g.spent; pass(g); if (g.dropped && !spent && g.kind === 'wpn') G.weapon = g.wpnId; };
  // A dropped tank drives without the shop upgrade; the upgrade itself is never changed in the save.
  let tankDropped = false;
  vehicleUpdate = function testTanks(dt) {
    if (G.vehicleT <= 0) tankDropped = false;
    const rank = G.meta.vehicleDrop;
    if (!tankDropped || rank) { tanks(dt); return; }
    G.meta.vehicleDrop = 1;
    try { tanks(dt); } finally { G.meta.vehicleDrop = rank; }
  };

  // Drops need a level on screen. Starting one from here would reset the campaign and its upgrades, so the tool asks.
  const NEED_LEVEL = 'Start a level first, then drop things here.';
  let note = '';
  function inLevel() {
    if (G.state === 'perk') G.state = G.boss ? 'boss' : 'play';
    note = inRun() ? '' : NEED_LEVEL;
    return !note;
  }
  function wall(kind, val, wpnId) {
    const lane = G.px < CFG.W / 2 ? 'L' : 'R';       // on your side, so it comes to you
    gates.push({ lane, y: DROP_Y, h: GATE_H, kind, val, wpnId, weapon2: null, shot: 0, need: GATE_NEED, live: true,
      locked: false, pairId: ++gatePairSeq, spent: false, dropped: true });
  }
  function enemy(kind) {
    const e = enemies.alloc(), K = enemyRow(kind); if (!e) return;
    const burrows = kind === 4, lane = rr(-0.8, 0.8), size = Number.isFinite(K.scale) ? K.scale : 1;
    const hp = kindHp(kind, G.level) * (G.mode === 'endless' ? Math.pow(1.10, G.loop) : 1), pace = Number(worldCfg().approachMul);
    Object.assign(e, { kind, horde: false, lane, lane0: lane, y: burrows ? CFG.H - 185 : DROP_Y + rr(0, 60), baseX: 0,
      phase: rr(0, 6.283), mode: burrows ? 1 : 0, vx: rr(-18, 18),
      vy: ((K.spd || 40) + G.level * 7 + CFG.scrollSpd * 0.35) * (pace > 0 ? Math.min(4, pace) : 1),
      maxhp: hp, hp, r: (K.r || 14) * size, t: 0, acidT: 0, poisonT: 0, poisonDps: 0, buffed: 0, kb: 0, burnT: 0, burnDps: 0 });
    e.x = CFG.W / 2 + lane * roadHalfWidthAtY(e.y);
  }
  const dropNow = {
    weapon(i) { wall('wpn', 0, i); },
    squad(n) { wall('add', n, null); },
    orbs(kind, n = ORBS) {
      for (let i = 0; i < n; i++) { const p = pickups.alloc(); if (p) Object.assign(p, { x: G.px + rr(-90, 90), y: DROP_Y + rr(0, 120), kind }); }
    },
    tank() { tankDropped = true; G.vehicleT = TANK_SECONDS; G.vehicleFire = 0; },
    roller(armoured) { spawnRoller(armoured); },
    enemy(kind, n = 1) { for (let i = 0; i < n; i++) enemy(kind); },
    boss(queen, look) {                               // look: another picture for her, such as IMGS.queenMaw
      const level = G.level;                          // the game picks the boss by level; borrow the right one
      G.level = queen ? CFG.levels : Math.min(level, CFG.levels - 1);
      try { spawnBoss(); } finally { G.level = level; }
      if (G.boss) Object.assign(G.boss, { dropped: true, look });
    },
    clear() { enemies.each(e => enemies.release(e)); rollers.length = 0; gates.length = 0; G.boss = null; if (G.state === 'boss') G.state = 'play'; },
  };
  const drop = Object.fromEntries(Object.entries(dropNow).map(([name, fn]) => [name, (...a) => { if (inLevel()) fn(...a); }]));

  // A dropped boss must not unlock endless mode, and nothing from one run may leak into the next.
  const kill = bossKill, start = startRun, nextStart = levelStart;
  bossKill = function testKill() {
    const endless = G.meta.endless, dropped = G.boss && G.boss.dropped;
    kill();
    if (dropped && G.meta.endless !== endless) { G.meta.endless = endless; save(); }
  };
  const forced = new Set();                          // FORGE_DBG switches turned on from this screen: they end with the run
  function force(name) { FORGE_DBG[name] = !FORGE_DBG[name]; if (FORGE_DBG[name]) forced.add(name); else forced.delete(name); }
  startRun = function testStart(...a) {
    start(...a);
    kept = null;
    for (const name of forced) FORGE_DBG[name] = false;
    forced.clear();
    for (const name of perksOn.keys()) perksOn.set(name, 0);
  };
  levelStart = function testLevel() { onlyMine = false; note = ''; nextStart(); if (isOpen()) draw(); };

  // ---------- the screen ----------
  const css = document.createElement('style');
  css.textContent = `
#spawnTool{position:fixed;z-index:60;display:none;flex-direction:column;box-sizing:border-box;background:rgba(6,14,17,.94);border:1px solid #2fd;border-radius:8px;color:#dff;font:15px/1.3 Segoe UI,system-ui,sans-serif}
#spawnTool.open{display:flex}
#spawnTool header,#spawnTool nav{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px 0;align-items:center}#spawnTool b{font-size:16px;color:#4ff;margin-right:auto}
#spawnTool p{margin:8px 10px 0;color:#ffd23f}
#spawnTool .list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px;padding:8px 10px 10px;overflow-y:auto;min-height:0}
#spawnTool .item{display:flex;gap:6px;align-items:center;background:#0d2227;border-radius:5px;padding:5px 5px 5px 10px;min-height:38px}#spawnTool .item span{flex:1}
#spawnTool button{background:#123a40;color:#dff;border:1px solid #2a7a80;border-radius:5px;padding:0 10px;min-height:36px;min-width:40px;font:inherit;cursor:pointer}
#spawnTool button:hover{border-color:#4ff}#spawnTool button:focus-visible{outline:2px solid #fff;outline-offset:1px}
#spawnTool button[aria-pressed=true]{background:#7cff4f;color:#062;border-color:#7cff4f;font-weight:700}
#spawnBtn{position:fixed;z-index:49;width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:#120a24;color:#7cff4f;border:1px solid #7cff4f;border-radius:8px;font-size:22px;cursor:pointer}`;
  document.head.append(css);
  const panel = document.createElement('div');
  panel.id = 'spawnTool'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Spawn tool');
  const opener = document.createElement('button');
  opener.id = 'spawnBtn'; opener.type = 'button'; opener.textContent = '✚'; opener.title = 'Spawn tool (F4)'; opener.setAttribute('aria-label', 'Spawn tool');
  document.body.append(panel, opener);
  for (const kind of ['pointerdown', 'mousedown', 'touchstart']) for (const box of [panel, opener]) box.addEventListener(kind, e => e.stopPropagation());   // a tap here never steers

  const TABS = ['Weapons', 'Items', 'Enemies', 'Bosses'];
  let tab = 'Enemies', acts = [];
  const act = fn => acts.push(fn) - 1;
  const btn = (text, fn, on) => `<button type="button" data-a="${act(fn)}"${on === undefined ? '' : ` aria-pressed="${on}"`}>${text}</button>`;
  const item = (name, ...buttons) => `<div class="item"><span>${name}</span>${buttons.join('')}</div>`;
  const onOff = (on, set) => btn(on ? 'On' : 'Off', () => { set(!on); applyGive(); }, on);
  const LISTS = {
    Weapons: () => WEAPONS.map((w, i) => item(w.name, onOff(worn.includes(i), on => setWeapon(i, on)), btn('Drop', () => drop.weapon(i)))),
    Items: () => [
      ...PERKS.map(p => item(p, onOff(perksOn.has(p), on => setPerk(p, on)))),
      item('Soldiers', btn('+10', () => drop.squad(10)), btn('−10', () => drop.squad(-10))),
      item('Money orbs', btn('Drop', () => drop.orbs(1))), item('Power-up orbs', btn('Drop', () => drop.orbs(0))),
      item('Tank', btn('Drop', () => drop.tank())),
      item('Roller', btn('Drop', () => drop.roller(false))), item('Armoured roller', btn('Drop', () => drop.roller(true))),
    ],
    Enemies: () => CODEX.map((c, i) => item(c.name, ...[1, 5, 20].map(n => btn(String(n), () => drop.enemy(i, n))))),
    Bosses: () => [item('Praetorian', btn('Drop', () => drop.boss(false))), item('Brood Queen', btn('Drop', () => drop.boss(true))),
      item('The Maw', btn('Drop', () => drop.boss(true, IMGS.queenMaw))), item('The Reaper', btn('Drop', () => drop.boss(true, IMGS.queenReaper)))],
  };
  function place() {
    const r = cv.getBoundingClientRect(), w = Math.min(innerWidth - 12, Math.max(340, r.width - 12));
    Object.assign(panel.style, { left: Math.max(6, r.left + (r.width - w) / 2) + 'px', top: '6px', width: w + 'px', height: Math.round(innerHeight * 0.42) + 'px' });
    const f = document.getElementById('forgeBtn').getBoundingClientRect();
    if (f.width) Object.assign(opener.style, { left: f.left + 'px', top: f.top - 52 + 'px' });
  }
  function draw() {
    acts = [];
    const scroll = panel.querySelector('.list') ? panel.querySelector('.list').scrollTop : 0;
    panel.innerHTML = `<header><b>Spawn tool</b>${btn('Only my drops', () => { onlyMine = !onlyMine; heldT = G.levelT; }, onlyMine)}` +
      btn('Freeze', () => force('pause'), !!FORGE_DBG.pause) +
      btn('Can’t die', () => force('invincible'), !!FORGE_DBG.invincible) +
      `${btn('Clear', drop.clear)}${btn('Close', () => open(false))}</header>` +
      `<nav>${TABS.map(t => btn(t, () => { tab = t; }, t === tab)).join('')}</nav>${note ? `<p role="status">${note}</p>` : ''}<div class="list">${LISTS[tab]().join('')}</div>`;
    panel.querySelector('.list').scrollTop = scroll;
  }
  panel.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]'); if (!b) return;
    const at = b.dataset.a; acts[at](); draw();
    const same = panel.querySelector(`button[data-a="${at}"]`); if (same) same.focus();
  });
  const isOpen = () => panel.classList.contains('open');
  function open(on) {
    panel.classList.toggle('open', on);
    if (on) { place(); draw(); } else FORGE_DBG.pause = false;   // frozen things start moving when you close it
  }
  opener.onclick = () => open(!isOpen());
  addEventListener('keydown', e => { if (e.key === 'F4') { e.preventDefault(); open(!isOpen()); } else if (e.key === 'Escape' && isOpen()) open(false); });
  addEventListener('resize', place);
  place(); setTimeout(place, 1000);

  const gameUpdate = update;
  update = function testUpdate(dt) { applyGive(); return gameUpdate(dt); };
  window.HiveTest = { give, open, isOpen, drop, state: () => ({ weapon: G.weapon, worn: [...worn], perks: { ...G.perks }, onlyMine }) };
})();
