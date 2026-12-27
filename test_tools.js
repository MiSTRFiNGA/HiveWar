// ============================================================================
// TEST TOOLS: the WAR FORGE screen. Zelda Forge's panel (Eric 2026-12-16: the format for every game) with War's names
// and pictures: ITEMS on and off, SPAWN enemies, bosses and items, CHEATS, and in the headset the button menu.
// Opened by holding both thumbsticks in the headset, or F4 / the ✚ button (above FORGE's) on a computer or phone.
// It needs FORGE on the page, so a build without FORGE has no test tools either. The game waits while it is open.
//   HiveTest.open(true|false), .toggle()   the screen
//   HiveTest.wear(i, on) .perk(name, on) .cheat(id, on)
//   HiveTest.drop.weapon(i) .squad(n) .orbs(kind, n) .tank() .roller(armoured) .enemy(kind, n) .boss(kind)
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
  function applyGive() {
    if (!inRun()) return;
    if (worn.length) { if (kept === null) kept = G.weapon; G.weapon = worn[worn.length - 1]; }
    else if (kept !== null) { G.weapon = kept; kept = null; }
    for (const name of perksOn.keys()) G.perks[name] = BAL.perks.maxRank;
  }

  // ---------- cheats: they stay on until switched off; the headset app remembers them ----------
  const CHEATS = [['god', 'Can’t die'], ['lives', 'Squad never below 10'], ['ammo', 'Squad of at least 60'],
    ['onehit', 'One-hit enemies'], ['kit', 'Unlimited credits (you keep them)']];
  const SQUAD_FLOOR = 10, BIG_SQUAD = 60, CREDITS = 999999, CHEATS_KEY = 'hivewar.cheats';
  const cheats = {};
  let invincibleBefore = null;
  function setCheat(id, on) {
    cheats[id] = on;
    if (id === 'god') {
      if (on && invincibleBefore === null) { invincibleBefore = !!FORGE_DBG.invincible; FORGE_DBG.invincible = true; }
      else if (!on && invincibleBefore !== null) { FORGE_DBG.invincible = invincibleBefore; invincibleBefore = null; }
    }
    if (window.QuestNative) try { localStorage.setItem(CHEATS_KEY, JSON.stringify(cheats)); } catch (e) { console.warn('cheats not saved:', e); }
  }
  if (window.QuestNative) try {
    const saved = JSON.parse(localStorage.getItem(CHEATS_KEY)) || {};
    for (const [id] of CHEATS) if (saved[id] === true) setCheat(id, true);
  } catch (e) { console.warn('saved cheats not read:', e); }
  function applyCheats() {
    if (cheats.kit) G.credits = Math.max(G.credits || 0, CREDITS);
    if (!inRun()) return;
    if (cheats.lives) G.squad = Math.max(G.squad, SQUAD_FLOOR);
    if (cheats.ammo) G.squad = Math.max(G.squad, BIG_SQUAD);
    if (cheats.onehit) enemies.each(e => { if (e.hp > 1) e.hp = 1; });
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
    boss(kind) {                                      // a name from BOSS_KINDS
      const level = G.level;                          // the last level has no guardian health of its own; borrow level 9's
      G.level = kind === 'queen' ? CFG.levels : Math.min(level, CFG.levels - 1);
      try { spawnBoss(kind); } finally { G.level = level; }
      if (G.boss) G.boss.dropped = true;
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
  startRun = function testStart(...a) {
    start(...a);
    kept = null;
    for (const name of perksOn.keys()) perksOn.set(name, 0);
  };
  levelStart = function testLevel() { onlyMine = false; note = ''; nextStart(); if (isOpen()) draw(); };

  // ---------- pictures: the game's own art, first frame, without the empty space around it ----------
  const CLEAR = 24, trimmed = new Map();             // alpha below this is empty; picture + frame -> its box
  function cell(img, i, w) {
    const key = `${img.src || ''}:${i}:${w}:${img.height}`, known = img.src && trimmed.get(key);
    if (known) return { img, ...known };
    const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); c.width = Math.ceil(w); c.height = img.height;
    x.drawImage(img, i * w, 0, w, img.height, 0, 0, w, img.height);
    const a = x.getImageData(0, 0, c.width, c.height).data;
    let left = c.width, right = -1, top = c.height, bottom = -1;
    for (let at = 3; at < a.length; at += 4) if (a[at] > CLEAR) {
      const px = (at >> 2) % c.width, py = (at >> 2) / c.width | 0;
      left = Math.min(left, px); right = Math.max(right, px); top = Math.min(top, py); bottom = Math.max(bottom, py);
    }
    const box = right < 0 ? { x: i * w, y: 0, w, h: img.height } : { x: i * w + left, y: top, w: right - left + 1, h: bottom - top + 1 };
    if (img.src) trimmed.set(key, box);
    return { img, ...box };
  }
  function enemyPicture(kind) {
    const walk = animSheet(kind, 's', 0);
    if (walk && walk.img && walk.img.ok) return cell(walk.img, 0, walk.img.height);
    const still = enemyImg(kind, 0);
    return still && still.ok ? cell(still, 0, still.width) : null;
  }
  function bossArt(kind) { const img = bossPicture({ kind }); return img && img.ok ? cell(img, 0, img.width / stripFrames(img)) : null; }
  const iconOf = (img, i) => (img && img.ok && i !== undefined ? cell(img, i, img.height) : null);
  const whole = img => (img && (img.ok || img.getContext) ? cell(img, 0, img.width) : null);
  function orbPicture(color) {                       // the orb as the game draws it, larger
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 64;
    x.shadowColor = x.fillStyle = color; x.shadowBlur = 14; x.beginPath(); x.arc(32, 32, 17, 0, 7); x.fill();
    x.shadowBlur = 0; x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.arc(26, 26, 6, 0, 7); x.fill();
    return cell(c, 0, 64);
  }
  const PERK_SIGN = { Magnet: '🧲', Overclock: '⚡' };   // these two have no icon in the game's own strip yet
  function paintPictures() {
    for (const c of panel.querySelectorAll('canvas[data-p]')) {
      const p = pics[c.dataset.p](); if (!p) continue;
      const x = c.getContext('2d'), k = Math.min(c.width / p.w, c.height / p.h);
      x.imageSmoothingQuality = 'high';
      x.drawImage(p.img, p.x, p.y, p.w, p.h, (c.width - p.w * k) / 2, (c.height - p.h * k) / 2, p.w * k, p.h * k);
    }
  }

  // ---------- the screen ----------
  const css = document.createElement('style');
  css.textContent = `
@font-face{font-family:'Exo 2';font-weight:600;src:url(assets/fonts/Exo2-SemiBold.woff2) format('woff2')}
@font-face{font-family:'Exo 2';font-weight:700;src:url(assets/fonts/Exo2-Bold.woff2) format('woff2')}
#spawnTool{--cyan:#22d3ee;--card:#1a2129;--track:#30363d;--muted:#8b949e;position:fixed;z-index:60;display:none;flex-direction:column;gap:9px;box-sizing:border-box;padding:10px 14px;overflow-y:auto;
 border:2.5px solid #57bff2;border-radius:4px;color:#e6edf3;font:600 14px/1.15 'Exo 2',system-ui,sans-serif;
 background:radial-gradient(circle at 9% 4%,rgba(34,211,238,.16),transparent 45%),radial-gradient(circle at 93% 96%,rgba(167,139,250,.14),transparent 50%),linear-gradient(#05070d,#101418)}
#spawnTool.open{display:flex}
#spawnTool header{display:flex;align-items:center;gap:10px}#spawnTool header img{width:52px;height:52px}
#spawnTool h2{margin:0;font:700 25px/1 'Exo 2',system-ui,sans-serif;color:#fff}#spawnTool h2 small{display:block;font-size:12px;color:var(--cyan);margin-bottom:3px}
#spawnTool header i{font-style:normal;color:var(--muted);margin-right:auto}
#spawnTool h3{margin:2px 0 0;font:600 14px/1 'Exo 2',system-ui,sans-serif;color:var(--muted);display:flex;align-items:center;justify-content:space-between}
#spawnTool .row{display:flex;gap:7px}#spawnTool .row>*{flex:1}
#spawnTool .grid{display:grid;gap:6px}
#spawnTool button{box-sizing:border-box;min-width:0;min-height:40px;padding:4px 8px;background:var(--card);color:#e6edf3;border:1.4px solid var(--track);border-radius:9px;font:700 14px/1.1 'Exo 2',system-ui,sans-serif;cursor:pointer}
#spawnTool button:hover,#spawnTool button.hot{border-color:var(--cyan);background:#1c4151}#spawnTool button:focus-visible{outline:2px solid #fff;outline-offset:1px}
#spawnTool button.strong{background:var(--cyan);color:#05070d;border-color:var(--cyan)}#spawnTool button.strong.hot{outline:3px solid #fff;outline-offset:-3px}
#spawnTool button.card{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;padding:5px 3px 6px;font-weight:600;font-size:12px}
#spawnTool .small button.card{font-size:10.5px;letter-spacing:-.35px;padding:5px 1px 6px}
#spawnTool button.card[aria-pressed=true]{background:#1c4854;border:3px solid var(--cyan);padding:3px 1px 4px}
#spawnTool .card canvas{background:radial-gradient(circle,rgba(120,170,200,.42),transparent 68%)}
#spawnTool .card canvas,#spawnTool .card em{width:52px;height:52px;font:normal 38px/52px system-ui,sans-serif}
#spawnTool button.switch{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 12px;min-height:50px;font-weight:600;font-size:15px;text-align:left}
#spawnTool .switch u{flex:none;width:52px;height:26px;border-radius:13px;background:var(--track);position:relative}
#spawnTool .switch u::after{content:'';position:absolute;top:3.5px;left:4px;width:19px;height:19px;border-radius:50%;background:var(--muted)}
#spawnTool .switch[aria-pressed=true] u{background:var(--cyan)}#spawnTool .switch[aria-pressed=true] u::after{left:29px;background:#fff}
#spawnTool button.map{display:flex;justify-content:space-between;align-items:center;gap:6px;font-weight:600;font-size:13px;text-align:left}#spawnTool .map b{color:var(--cyan);text-align:right}
#spawnTool footer{margin-top:auto;color:var(--muted);font-size:13px}#spawnTool footer p{margin:0 0 5px;color:var(--cyan);font-size:16px}
#spawnBtn{position:fixed;z-index:49;width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:#120a24;color:#7cff4f;border:1px solid #7cff4f;border-radius:8px;font-size:22px;cursor:pointer}`;
  document.head.append(css);
  const panel = document.createElement('div');
  panel.id = 'spawnTool'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'War Forge');
  const opener = document.createElement('button');
  opener.id = 'spawnBtn'; opener.type = 'button'; opener.textContent = '✚'; opener.title = 'War Forge (F4)'; opener.setAttribute('aria-label', 'War Forge');
  document.body.append(panel, opener);
  for (const kind of ['pointerdown', 'mousedown', 'touchstart']) for (const box of [panel, opener]) box.addEventListener(kind, e => e.stopPropagation());   // a tap here never steers

  const TABS = ['ITEMS', 'SPAWN', 'CHEATS'], PAGES = ['ENEMIES', 'BOSSES', 'ITEMS'], COUNTS = [1, 5, 20];
  const BOSS_LABELS = [['praetorian', 'Praetorian'], ['maw', 'The Maw'], ['reaper', 'The Reaper'], ['queen', 'Brood Queen']];
  let tab = 'SPAWN', page = 'ENEMIES', count = 1, acts = [], pics = [];
  let app = null;                                    // the headset app: { send(text), state() } from quest.js
  const btn = (html, fn, { cls = '', on } = {}) =>
    `<button type="button" data-a="${acts.push(fn) - 1}" class="${cls}"${on === undefined ? '' : ` aria-pressed="${on}"`}>${html}</button>`;
  const choice = (text, fn, on) => btn(text, fn, { cls: on ? 'strong' : '', on });
  const picture = (pic, sign) => (sign ? `<em>${sign}</em>` : `<canvas width="104" height="104" data-p="${pics.push(pic) - 1}"></canvas>`);
  const card = (name, pic, fn, on, sign) => btn(`${picture(pic, sign)}<span>${name}</span>`, fn, { cls: 'card', on });
  const toggle = (name, on, set) => btn(`<span>${name}</span><u></u>`, () => set(!on), { cls: 'switch', on });
  const grid = (cols, cells) => `<div class="grid${cols > 6 ? ' small' : ''}" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${cells.join('')}</div>`;
  const row = cells => `<div class="row">${cells.join('')}</div>`;
  const say = (text, fn) => () => { note = ''; fn(); if (!note) note = text; };
  const spawnCard = (name, pic, fn, text = `${name}: there when you close this.`) => card(name, pic, say(text, fn));

  const gunPicture = i => () => iconOf(IMGS.weaponIcons, i);
  const VIEWS = {
    ITEMS: () => [
      row([btn('TAKE EVERYTHING OFF', () => { worn = []; for (const p of PERKS) setPerk(p, false); applyGive(); note = 'Your own gun and power-ups are back.'; })]),
      '<h3>Weapons: the last one switched on is in hand</h3>',
      grid(5, WEAPONS.map((w, i) => card(w.name, gunPicture(i), () => { setWeapon(i, !worn.includes(i)); applyGive(); }, worn.includes(i)))),
      '<h3>Power-ups, at full strength</h3>',
      grid(5, PERKS.map(p => card(p, () => iconOf(IMGS.perkIcons, PERK_ICON[p]), () => { setPerk(p, !perksOn.has(p)); applyGive(); }, perksOn.has(p), PERK_SIGN[p]))),
    ],
    SPAWN: () => [
      row([...PAGES.map(p => choice(p, () => { page = p; }, p === page)), btn('CLEAR SCREEN', say('The road is clear.', drop.clear))]),
      ...SPAWNS[page](),
      ...buttonMenu(),
    ],
    CHEATS: () => [
      grid(2, [
        ...CHEATS.map(([id, name]) => toggle(name, !!cheats[id], on => setCheat(id, on))),
        toggle('Only what I spawn', onlyMine, on => { onlyMine = on; heldT = G.levelT; }),
        ...(app ? [toggle('Tabletop: see your room', !!app.state().room, on => app.send(`set Passthrough ${on ? 'On' : 'Off'}`))] : []),
      ]),
      ...(window.CITY3D && CITY3D.mod && CITY3D.mod.has ? [row([toggle('MODS: Alien (the game starts again)', CITY3D.mod.on, on => CITY3D.setMod(on))])] : []),
      row([btn('OPEN HiVE FORGE (GAME EDITOR)', openEditor)]),
    ],
  };
  const SPAWNS = {
    ENEMIES: () => [
      row(COUNTS.map(n => choice(`${n} AT A TIME`, () => { count = n; }, n === count))),
      grid(6, CODEX.map((c, i) => spawnCard(c.name, () => enemyPicture(i), () => drop.enemy(i, count), `${count} × ${c.name}: there when you close this.`))),
    ],
    BOSSES: () => [grid(4, BOSS_LABELS.map(([kind, name]) => spawnCard(name, () => bossArt(kind), () => drop.boss(kind))))],
    ITEMS: () => [
      grid(7, [
        ...WEAPONS.map((w, i) => spawnCard(w.name, gunPicture(i), () => drop.weapon(i))),
        spawnCard('10 soldiers', () => iconOf(IMGS.soldierAnim, 0), () => drop.squad(10)),
        spawnCard('10 fewer', () => iconOf(IMGS.soldierAnim, 0), () => drop.squad(-10)),
        spawnCard('Money orbs', () => orbPicture('#2f8'), () => drop.orbs(1)),
        spawnCard('Power-up orbs', () => orbPicture('#39f'), () => drop.orbs(0)),
        spawnCard('Tank', () => whole(IMGS.tank), () => drop.tank()),
        spawnCard('Roller', () => whole(rollerArt(false)), () => drop.roller(false)),
        spawnCard('Armoured roller', () => whole(rollerArt(true)), () => drop.roller(true)),
      ]),
    ],
  };
  function buttonMenu() {
    const s = app && app.state();
    if (!s || !s.buttons.length) return [];
    return [`<h3><span>Buttons: pick one, then press the new button</span>${btn('ALL BACK TO NORMAL', () => app.send('reset'))}</h3>`,
      grid(2, s.buttons.map(([id, name, now]) => btn(`<span>${name}</span><b>${s.picking === id ? 'Press it now' : now || 'none'}</b>`,
        () => app.send(`bind ${id}`), { cls: s.picking === id ? 'map strong' : 'map' })))];
  }
  function openEditor() {
    open(false);
    if (!document.getElementById('forge').classList.contains('open')) document.getElementById('forgeBtn').click();
  }
  function place() {
    const r = cv.getBoundingClientRect(), w = Math.min(innerWidth - 12, Math.max(340, Math.min(620, r.width - 12)));
    Object.assign(panel.style, { left: Math.max(6, r.left + (r.width - w) / 2) + 'px', top: '6px', width: w + 'px', height: innerHeight - 12 + 'px' });
    const f = document.getElementById('forgeBtn').getBoundingClientRect();
    if (f.width) Object.assign(opener.style, { left: f.left + 'px', top: f.top - 52 + 'px' });
  }
  function draw() {
    acts = []; pics = [];
    const scroll = panel.scrollTop;
    panel.innerHTML = `<header><img src="assets/icons/hivemind_alien.png" alt=""><h2><small>HiVEMiND</small>WAR FORGE</h2><i>Game paused</i>${btn('CLOSE', () => open(false))}</header>` +
      row(TABS.map(t => choice(t, () => { tab = t; note = ''; }, t === tab))) + VIEWS[tab]().join('') +
      `<footer><p role="status">${note || (inRun() ? 'Ready.' : NEED_LEVEL)}</p>${app ? 'Point with the right controller and pull the trigger. Pick CLOSE to go back.' : 'F4, Esc or CLOSE goes back to the game.'}</footer>`;
    panel.scrollTop = scroll;
    paintPictures();
  }
  panel.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]'); if (!b) return;
    const at = b.dataset.a; acts[at](); if (!isOpen()) return;
    draw();
    const same = panel.querySelector(`button[data-a="${at}"]`); if (same) same.focus({ preventScroll: true });
  });
  const isOpen = () => panel.classList.contains('open');
  let pausedBefore = false;
  function open(on) {
    if (on === isOpen()) return;
    panel.classList.toggle('open', on);
    if (on) { pausedBefore = !!FORGE_DBG.pause; FORGE_DBG.pause = true; note = ''; place(); draw(); } else FORGE_DBG.pause = pausedBefore;
    if (app) app.send(on ? 'open' : 'closed');
  }
  opener.onclick = () => open(!isOpen());
  addEventListener('keydown', e => { if (e.key === 'F4') { e.preventDefault(); open(!isOpen()); } else if (e.key === 'Escape' && isOpen()) open(false); });
  addEventListener('resize', place);
  place(); setTimeout(place, 1000);

  const gameUpdate = update;
  update = function testUpdate(dt) { applyGive(); applyCheats(); return gameUpdate(dt); };
  window.HiveTest = { open, toggle: () => open(!isOpen()), isOpen, drop, cheat: setCheat,
    wear(i, on) { setWeapon(i, on); applyGive(); }, perk(name, on) { setPerk(name, on); applyGive(); },
    setApp(link) { app = link; app.send('ready'); }, redraw() { if (isOpen()) draw(); },
    state: () => ({ weapon: G.weapon, worn: [...worn], perks: { ...G.perks }, cheats: { ...cheats }, onlyMine }) };
})();
