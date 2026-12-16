// ============================================================================
// QUEST SCENE: feeds the native Quest app's 3D views (tabletop board and first
// person, quest/cpp/scene3d.h). Only runs inside the app (window.QuestNative).
//   QuestNative.world(text)  each level: the corridor's shape and the level's art;
//   QuestNative.scene(text)  every frame while a 3D view is on: the board window,
//                            the squad, every sprite, the gates and what happened.
//
// The flat game draws a fake-perspective road: screen y gives a depth z (0 at the
// horizon, 1 at the bottom) and the floor tiles follow density / (0.19 + z), a
// 1/distance law. Here every screen position is turned back into a straight lane
// (x 0..540 across, y along it; the squad's feet near y = 960, the hive far up at
// small y), so in 3D things stand where the flat picture shows them.
//
// Line formats (lane px; sprite feet at x,y; art paths are under assets/):
//   Z x0 x1 nearY tileLen behind wallH tilesAcross wallUnits density
//   I path sideL sideR backdrop                       ('-' = none)
//   V camX camY viewW viewH state   F scroll   P x y weapon firing
//   A <art> x y h left self step flash u0 u1 v0 v1    (upright cutout, cropped to one frame)
//   G <art> x y w h angle                             (flat on the ground: the tanks)
//   W x0 x1 y h look label                            (a gate: look 0 good 1 bad 2 spent)
//   D rrggbb x y z size                               (coloured dot: bullets, orbs, hazards)
//   E boom x y | E kill x y type | E hit x y vx vy amount
//   K / B u v w h                                     (HUD crops for the hand panels, fractions)
// quest.js calls QuestScene.publish(view) after each game frame.
// ============================================================================
(function questScene() {
  'use strict';
  const NATIVE = typeof window.QuestNative === 'object' && window.QuestNative !== null &&
    typeof window.QuestNative.scene === 'function';
  if (!NATIVE && !/[?&]quest(?:[=&]|$)/.test(location.search)) return;   // desktop ?quest: lines kept for tests
  const send = NATIVE ? window.QuestNative : {
    world(text) { window.QuestScene.lastWorld = text; },
    scene(text) { window.QuestScene.lastFrame = text; },
  };

  const TILE_LEN = 70, BEHIND = 400, DENSITY = 13, TILES_ACROSS = 4;
  const LANE_W = 540, MID = LANE_W / 2, NEAR_Y = 960;
  const WALL_H = 660;              // the flat walls rise 1.16 x the camera height (WALL_RISE), ~569 px
  const BOARD = { x: -40, y: -560, w: 620, h: 1640 };   // the tabletop window: lane, walls, the near stretch
  const GATE_H = 120;
  const MAX_BULLETS = 160, MAX_EVENTS = 64, MAX_SPLATS = 60;
  const KILL_TYPE = [0, 1, 3, 0, 0, 2, 0, 0, 0, 0, 3, 2];   // enemy kind -> effects: goo acid psychic cyber
  let worldKey = '';
  let events = [];

  const r1 = v => Math.round(v * 10) / 10;
  function hex(c) {
    if (typeof c !== 'string' || c[0] !== '#') return 'ffffff';
    const h = c.slice(1);
    if (h.length === 3 || h.length === 4) return h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return h.length >= 6 ? h.slice(0, 6) : 'ffffff';
  }
  // An image's path under assets/ (what the native loader opens), or null for art it cannot load:
  // FORGE uploads (data:/blob: URLs) and canvases drawn by the game.
  function artPath(img) {
    if (!img || !img.src || img.ok === false) return null;
    const src = img.currentSrc || img.src;
    if (src.startsWith('data:') || src.startsWith('blob:')) return null;
    const i = src.lastIndexOf('/assets/');
    return i < 0 ? null : decodeURIComponent(src.slice(i + 8).split(/[?#]/)[0]);
  }

  // ---- screen -> lane ----
  function depthLinear(y) { return (y - HORIZON_Y) / (CFG.H - HORIZON_Y); }
  function laneY(y) {
    const zl = Math.max(0, depthLinear(y));
    const zf = Math.pow(zl, 1 / 1.6);                     // the floor's depth at that row (drawPerspectiveRoad zAt)
    return NEAR_Y - TILE_LEN * (DENSITY / (0.19 + zf) - DENSITY / 1.19);
  }
  function laneX(x, y) { return MID + (x - CFG.W / 2) / roadHalfWidthAtY(y) * MID; }

  // ---- events: the game's own functions are wrapped; they still run unchanged ----
  function note(line) { if (events.length < MAX_EVENTS) events.push(line); }
  function wrap(name, before) {
    const original = window[name];
    if (typeof original !== 'function') return;
    window[name] = function wrapped(...args) {
      try { before(...args); } catch (e) { /* effects are cosmetic; never break the game */ }
      return original.apply(this, args);
    };
  }
  wrap('boom', (x, y) => note(`E boom ${r1(laneX(x, y))} ${r1(laneY(y))}`));
  wrap('gore', (x, y, kind) => note(`E kill ${r1(laneX(x, y))} ${r1(laneY(y))} ${KILL_TYPE[kind] || 0}`));
  wrap('fx', (x, y) => { if (Math.random() < 0.3) note(`E hit ${r1(laneX(x, y))} ${r1(laneY(y))} 0 60 4`); });

  function sendWorld() {
    const env = envNow();
    const paths = [env.path, env.sideL, env.sideR, env.bg].map(im => artPath(im) || '-');
    const key = G.level + '|' + paths.join(' ');
    if (key === worldKey) return;
    if (paths[0] !== '-' && !(env.path && env.path.ok)) return;    // wait for the floor art to load
    worldKey = key;
    send.world([
      `Z 0 ${LANE_W} ${NEAR_Y} ${TILE_LEN} ${BEHIND} ${WALL_H} ${TILES_ACROSS} ${WALL_UNITS} ${DENSITY}`,
      `I ${paths.join(' ')}`,
    ].join('\n'));
  }

  // One cell of a horizontal sheet, trimmed to the sheet's drawn area (sheetUnion), at a given world height.
  function sheetLine(out, img, frame, x, y, size, self, step, flash) {
    const path = artPath(img);
    if (!path || !img.width) return false;
    const cs = img.height, u = sheetUnion(img), W = img.width, H = img.height;
    const s = size / Math.max(u.w, u.h, 1);
    const u0 = (frame * cs + u.x) / W, u1 = (frame * cs + u.x + u.w) / W;
    out.push(`A ${path} ${r1(x)} ${r1(y)} ${r1(u.h * s)} 0 ${self ? 1 : 0} ${step.toFixed(2)} ${flash ? 1 : 0} ` +
      `${u0.toFixed(4)} ${u1.toFixed(4)} ${(u.y / H).toFixed(4)} ${((u.y + u.h) / H).toFixed(4)}`);
    return true;
  }

  function enemyLines(out) {
    enemies.each(e => {
      if (e.mode === 1) return;                                // burrowed / telegraph ring only
      const x = laneX(e.x, e.y), y = laneY(e.y), size = e.r * 3.0;
      const a = animSheet(e.kind, animFace(e));
      if (a && a.img && a.img.ok) {
        const frames = Math.max(1, a.frames || 4), f = Math.floor(e.t * (a.fps || 8)) % frames;
        if (sheetLine(out, a.img, f, x, y, size, false, e.t * 6, e.hp < e.maxhp && e.t % 0.2 < 0.05)) return;
      }
      const pic = enemyImg(e.kind, e._pi), path = artPath(pic);
      if (path) { out.push(`A ${path} ${r1(x)} ${r1(y)} ${r1(e.r * 2.6)} 0 0 ${(e.t * 6).toFixed(2)} 0`); return; }
      out.push(`D 93ff7a ${r1(x)} ${r1(y)} ${r1(e.r)} ${r1(e.r * 2)}`);
    });
  }

  // drawSquad's formation: up to 20 troopers in rows of 7 around G.px. The middle of the front row is "self"
  // (hidden in first person: you are standing there).
  function squadLines(out) {
    const n = G.squad <= 5 ? G.squad : Math.min(20, 5 + Math.round((G.squad - 5) / 64));
    const y0 = playerY(), img = IMGS.soldierAnim;
    const tier = G.meta.soldierTier || 1, tierScale = 1 + (tier - 1) * 0.035;
    const sz = 58 * tierScale * ENT('player.soldier').scale;
    const front = Math.min(7, n), selfIndex = Math.floor((front - 1) / 2);
    for (let i = 0; i < n; i++) {
      const perRow = 7, row = Math.floor(i / perRow), inRow = i - row * perRow, rowN = Math.min(perRow, n - row * perRow);
      const sp = n > 10 ? 34 : 42;
      const sx = G.px + (inRow - (rowN - 1) / 2) * sp, sy = y0 + row * 26 + Math.abs(inRow - (rowN - 1) / 2) * 6 + 10;
      const x = laneX(sx, sy), y = laneY(sy), self = i === selfIndex;
      const f = img ? Math.floor(G.t * WEAPONS[G.weapon].rof * 1.2 + i * 0.3) % (img.frames || 4) : 0;
      if (!(img && img.ok && sheetLine(out, img, f, x, y, sz, self, 0, G.squadFlash > 0)))
        out.push(`D 66ffff ${r1(x)} ${r1(y)} 20 18`);
    }
  }

  function bossLines(out) {
    const B = G.boss;
    if (!B) return;
    const scale = ENT(B.queen ? 'boss.alienQueen' : 'boss.praetorian').scale;
    const ph = 300 * scale, feetY = Math.max(B.y + ph * 0.45, HORIZON_Y + 4);
    const x = laneX(B.x, feetY), y = laneY(feetY);
    if (!B.queen && window.PRAET && PRAET.idle.img.ok) {
      let a = PRAET.idle, f;
      if (B.dead && PRAET.death.img.ok) { a = PRAET.death; f = Math.min(a.frames - 1, Math.floor((1 - Math.max(0, G.bossKillT) / 1.6) * a.frames)); }
      else if (B.attack && PRAET.attack.img.ok) { a = PRAET.attack; f = Math.floor(B.attackClock * a.fps) % a.frames; }
      else f = Math.floor(B.t * a.fps) % a.frames;
      if (sheetLine(out, a.img, f, x, y, ph, false, 0, false)) return;
    }
    const img = B.queen ? IMGS.queen : IMGS.praet, path = artPath(img);
    if (path && img.width) out.push(`A ${path} ${r1(x)} ${r1(y)} ${r1(ph)} 0 0 0 0`);
  }

  function gateLines(out) {
    for (const g of gates) {
      if (!g.live) continue;
      const baseY = g.y + g.h, br = gateRect({ lane: g.lane, y: baseY });
      if (baseY < HORIZON_Y) continue;
      const good = (g.kind === 'add' && g.val >= 0) || (g.kind === 'mul' && g.val >= 1) || g.kind === 'wpn';
      const look = g.spent ? 2 : good ? 0 : 1;
      const label = g.spent ? '0' : g.kind === 'add' ? (g.val >= 0 ? '+' + g.val : String(g.val))
        : g.kind === 'mul' ? 'x' + g.val : g.kind === 'wpn' ? 'WPN' : 'WPN+' + (1 + g.val);
      const y = laneY(baseY), x0 = laneX(br.x, baseY), x1 = laneX(br.x + br.w, baseY);
      out.push(`W ${r1(x0)} ${r1(x1)} ${r1(y)} ${GATE_H} ${look} ${label}`);
      if (g.kind === 'wpn' && !g.spent && IMGS.weaponIcons && IMGS.weaponIcons.ok) {   // the gun on offer, above the wall
        const icons = IMGS.weaponIcons, cs = icons.height, path = artPath(icons);
        const wi = g.wpnId != null ? g.wpnId : Math.min(WEAPON_LAST, G.weapon + 1 + g.val);
        if (path && wi < Math.round(icons.width / cs))
          out.push(`A ${path} ${r1((x0 + x1) / 2)} ${r1(y + 2)} 70 0 0 0 0 ${(wi * cs / icons.width).toFixed(4)} ${((wi + 1) * cs / icons.width).toFixed(4)}`);
      }
    }
  }

  function tankLines(out) {
    const img = IMGS.tank, path = artPath(img);
    if (!path || !img.width) return;
    const tSc = ENT('vehicle.tank').scale, spread = ENT('vehicle.tank').range || ((EDIT.vehicles && EDIT.vehicles.spread) || 175);
    const th = 72 * tSc, tw = th * img.width / img.height, y = tankY();
    for (const side of [-1, 1]) {
      const x = laneX(G.px + side * spread, y);
      out.push(`G ${path} ${r1(x)} ${r1(laneY(y))} ${r1(tw)} ${r1(th)} 0`);
    }
  }

  function dotLines(out) {
    const col = hex(WEAPONS[G.weapon] && WEAPONS[G.weapon].col);
    let n = 0;
    bullets.each(b => {
      if (n++ >= MAX_BULLETS || b.y < HORIZON_Y) return;
      out.push(`D ${b.grenade ? 'ffb040' : col} ${r1(laneX(b.x, b.y))} ${r1(laneY(b.y))} 30 ${r1(Math.max(5, b.r * 2.4))}`);
    });
    pickups.each(p => out.push(`D ${p.kind === 0 ? '3399ff' : '22ff88'} ${r1(laneX(p.x, p.y))} ${r1(laneY(p.y))} 8 10`));
    for (const r of rollers) out.push(`D ${r.armored ? '5a5a70' : 'a0703c'} ${r1(laneX(r.x, r.y))} ${r1(laneY(r.y))} ${r1(r.size * 0.5)} ${r1(r.size)}`);
    let s = 0;
    splats.each(p => {
      if (s++ >= MAX_SPLATS || !p.spark || p.y < HORIZON_Y) return;
      out.push(`D ${hex(p._col)} ${r1(laneX(p.x, p.y))} ${r1(laneY(p.y))} 20 4`);
    });
  }

  // The hand panels: K = the top HUD's left block (squad, level), B = the whole top HUD strip. Fractions of the
  // page, keeping each panel's aspect (views.h kRadarPanelAspect 111/144, kHudPanelAspect 74/240).
  const HUD_K = `K 0.0000 0.0000 0.5000 ${(0.5 * 111 / 144 * 540 / 960).toFixed(4)}`;
  const HUD_B = `B 0.0000 0.0000 1.0000 ${(74 / 240 * 540 / 960).toFixed(4)}`;

  function frameLines() {
    const forge = document.getElementById('forge');
    const play = (G.state === 'play' || G.state === 'boss') && !(forge && forge.classList.contains('open'));   // FORGE shows on the flat screen
    const out = [`V ${BOARD.x} ${BOARD.y} ${BOARD.w} ${BOARD.h} ${play ? 1 : 0}`, `F ${((G.scrollT || 0) * 1.35).toFixed(3)}`, HUD_K, HUD_B];
    const py = playerY();
    out.push(`P ${r1(laneX(G.px, py))} ${r1(laneY(py))} hose ${play && !G.paused ? 1 : 0}`);
    gateLines(out);
    enemyLines(out);
    bossLines(out);
    squadLines(out);
    tankLines(out);
    dotLines(out);
    out.push(...events);
    events = [];
    return out.join('\n');
  }

  window.QuestScene = {
    publish(view) {
      try {
        sendWorld();
        if (view === 1 || view === 2) send.scene(frameLines());
        else events = [];
      } catch (e) {
        console.warn(`quest scene: ${e && e.message}`);
      }
    },
  };
})();
