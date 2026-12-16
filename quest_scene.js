// ============================================================================
// QUEST SCENE: feeds the native Quest app's 3D views (tabletop board and first
// person, quest/cpp/scene3d.h). Only runs inside the app (window.QuestNative).
//   QuestNative.world(text)  each level: the corridor's shape and the level's art;
//   QuestNative.scene(text)  every frame while a 3D view is on: the board window,
//                            the squad, every sprite, the gates and what happened.
//
// The flat game moves everything at a steady rate in SCREEN y (gates scrollSpd, enemies
// e.vy, bullets), so the lane here is linear in screen y: LANE_PER_SCREEN lane px per
// screen px, x 0..540 across, the screen bottom at y = 960, the hive mouth at FAR_Y.
// Things then walk at a steady speed, the crowd is as dense far away as close up, and the
// floor scrolls at exactly the gates' speed, so a gate stays on its floor tiles.
//
// Line formats (lane px; sprite feet at x,y; art paths are under assets/):
//   Z x0 x1 nearY tileLen behind wallH tilesAcross wallUnits density
//   I path sideL sideR backdrop                       ('-' = none)
//   V camX camY viewW viewH state   F scroll   P x y weapon firing
//   A <art> x y h left self step flash u0 u1 v0 v1 [rrggbb]  (upright cutout, cropped to one frame; a
//                                                     coloured glow ring on the floor under it)
//   G <art> x y w h angle                             (flat on the ground: the tanks)
//   W x0 x1 y h look label                            (a gate: look 0 good 1 bad 2 spent)
//   D rrggbb x y z size                               (coloured dot: bullets, orbs, hazards)
//   T rrggbb x y z size text...                       (a label facing you: counts, level, "+6" pops; size = height)
//   H rrggbb x y z w frac                             (a health bar facing you)
//   E boom x y | E kill x y type | E hit x y vx vy amount
// quest.js calls QuestScene.publish(view, held) after each game frame (view: 0 flat, 1 tabletop, 2 first
// person, 3 chase cam; held: the Quest menu or a snapshot froze the game, so the 3D picture stays up).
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

  const BEHIND = 400, TILES_ACROSS = 1;   // the floor picture spans the lane; scene3d mirrors it along the way
  const LANE_W = 540, MID = LANE_W / 2, NEAR_Y = 960;
  const LANE_PER_SCREEN = 1.5, FAR_Y = -560;
  const DENSITY_SPAN = 1 / 0.19 - 1 / 1.19;                // scene3d FarY() = nearY - tileLen * density * this
  const WALL_H = 660;              // the flat walls rise 1.16 x the camera height (WALL_RISE), ~569 px
  const BOARD = { x: -40, y: -560, w: 620, h: 1640 };   // the tabletop window: lane, walls, the near stretch
  const GATE_H = 120, ENEMY_SIZE = 4.2;   // enemies stand as tall as the troopers, so a crowd reads from above
  const MAX_BULLETS = 160, TRAIL = 3, MUZZLE_BLEND = 320, MAX_EVENTS = 64, MAX_SPLATS = 60;
  const KILL_TYPE = ['goo', 'acid', 'cyber', 'goo', 'goo', 'psy', 'goo', 'goo', 'goo', 'goo', 'cyber', 'psy', 'goo', 'goo', 'acid'];
  const RING = { enemy: 'ff2a1a', tough: 'ff9a1a', boss: 'ff30d0' };
  const POP_SECONDS = 1.1;
  let pops = [], lastSquad = 0, lastLevel = 0;
  let worldKey = '', tileLen = 135;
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
  function laneY(y) { return NEAR_Y - (CFG.H - y) * LANE_PER_SCREEN; }
  function laneX(x, y) { return MID + (x - CFG.W / 2) / roadHalfWidthAtY(y) * MID; }

  // The flat squad may stand on the road's edge; in the lane it (and everything placed around it) stays off the walls.
  const SQUAD_EDGE = 112, TANK_EDGE = 62, TANK_DROP = 130, BOSS_EDGE = 130;
  function insideLane(x, edge) { return Math.max(edge, Math.min(LANE_W - edge, x)); }
  function squadLaneX() { return insideLane(laneX(G.px, playerY()), SQUAD_EDGE); }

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
  wrap('gore', (x, y, kind) => note(`E kill ${r1(laneX(x, y))} ${r1(laneY(y))} ${KILL_TYPE[kind] || 'goo'}`));
  wrap('fx', (x, y) => { if (Math.random() < 0.3) note(`E hit ${r1(laneX(x, y))} ${r1(laneY(y))} 0 60 4`); });

  function sendWorld() {
    const env = envNow();
    const paths = [env.path, env.sideL, env.sideR, env.bg].map(im => artPath(im) || '-');
    const key = G.level + '|' + paths.join(' ');
    if (key === worldKey) return;
    if (paths[0] !== '-' && !(env.path && env.path.ok)) return;    // wait for the floor art to load
    if (paths[1] !== '-' && !(env.sideL && env.sideL.ok)) return;
    worldKey = key;
    tileLen = env.path && env.path.width ? LANE_W * env.path.height / env.path.width : 135;   // floor and wall art keep
    const wallLen = env.sideL && env.sideL.width ? WALL_H * env.sideL.width / env.sideL.height : WALL_H;   // their shape
    const density = (NEAR_Y - FAR_Y) / tileLen / DENSITY_SPAN;
    send.world([
      `Z 0 ${LANE_W} ${NEAR_Y} ${tileLen.toFixed(3)} ${BEHIND} ${WALL_H} ${TILES_ACROSS} ${(wallLen / tileLen).toFixed(4)} ${density.toFixed(5)}`,
      `I ${paths.join(' ')}`,
    ].join('\n'));
  }

  // One cell of a horizontal sheet, trimmed to the sheet's drawn area (sheetUnion), at a given world height.
  function sheetLine(out, img, frame, x, y, size, self, step, flash, ring) {
    const path = artPath(img);
    if (!path || !img.width) return false;
    const cs = img.height, u = sheetUnion(img), W = img.width, H = img.height;
    const s = size / Math.max(u.w, u.h, 1);
    const u0 = (frame * cs + u.x) / W, u1 = (frame * cs + u.x + u.w) / W;
    out.push(`A ${path} ${r1(x)} ${r1(y)} ${r1(u.h * s)} 0 ${self ? 1 : 0} ${step.toFixed(2)} ${flash ? 1 : 0} ` +
      `${u0.toFixed(4)} ${u1.toFixed(4)} ${(u.y / H).toFixed(4)} ${((u.y + u.h) / H).toFixed(4)}${ring ? ' ' + ring : ''}`);
    return true;
  }

  // Lit for a moment when a shot lands. Under steady fire it repeats at most twice a second: a headset picture must
  // never strobe (photosensitivity guidance draws the line at 3 flashes a second).
  const HIT_SECONDS = 0.08, HIT_EVERY = 0.5;
  const hits = new WeakMap();                                  // enemy slot -> its health last frame, when it last lit up
  function justHit(e) {
    const was = hits.get(e), fresh = !was || e.hp > was.hp || G.t < was.at;   // a new enemy in a reused slot, or a new run
    const at = fresh ? -HIT_EVERY : e.hp < was.hp && G.t - was.at >= HIT_EVERY ? G.t : was.at;
    hits.set(e, { hp: e.hp, at });
    return at >= 0 && G.t - at < HIT_SECONDS;
  }

  function enemyLines(out) {
    enemies.each(e => {
      if (e.mode === 1) return;                                // burrowed / telegraph ring only
      const size = e.r * ENEMY_SIZE, x = insideLane(laneX(e.x, e.y), size * 0.35), y = laneY(e.y);
      if (y < FAR_Y) return;                                   // still inside the hive
      const ring = e.horde ? RING.enemy : RING.tough;
      const a = animSheet(e.kind, animFace(e), e._pi);
      if (a && a.img && a.img.ok) {
        const frames = Math.max(1, a.frames || 4), f = Math.floor(e.t * (a.fps || 8)) % frames;
        if (sheetLine(out, a.img, f, x, y, size, false, e.t * 6, justHit(e), ring)) return;
      }
      const pic = enemyImg(e.kind, e._pi), path = artPath(pic);
      if (path) { out.push(`A ${path} ${r1(x)} ${r1(y)} ${r1(size * 0.87)} 0 0 ${(e.t * 6).toFixed(2)} 0 0 1 0 1 ${ring}`); return; }
      out.push(`D 93ff7a ${r1(x)} ${r1(y)} ${r1(e.r)} ${r1(e.r * 2)}`);
    });
  }

  // drawSquad's formation: squadShown() troopers in rows of 7 around G.px. The middle of the front row is "self"
  // (hidden in first person: you are standing there).
  function squadLines(out) {
    const n = squadShown(G.squad);
    const y0 = playerY(), img = IMGS.soldierAnim;
    const tier = G.meta.soldierTier || 1, tierScale = 1 + (tier - 1) * 0.035;
    const sz = 58 * tierScale * ENT('player.soldier').scale;
    const ring = hex(SOLDIER_TIER_COLORS[Math.min(tier, SOLDIER_TIER_COLORS.length) - 1]);
    const front = Math.min(7, n), selfIndex = Math.floor((front - 1) / 2);
    for (let i = 0; i < n; i++) {
      const perRow = 7, row = Math.floor(i / perRow), inRow = i - row * perRow, rowN = Math.min(perRow, n - row * perRow);
      const sp = n > 10 ? 34 : 42;
      const sx = G.px + (inRow - (rowN - 1) / 2) * sp, sy = y0 + row * 26 + Math.abs(inRow - (rowN - 1) / 2) * 6 + 10;
      const x = squadLaneX() + (sx - G.px) * 1.25, y = laneY(sy), self = i === selfIndex;
      const f = img ? Math.floor(G.t * WEAPONS[G.weapon].rof * 1.2 + i * 0.3) % (img.frames || 4) : 0;
      if (!(img && img.ok && sheetLine(out, img, f, x, y, sz, self, 0, G.squadFlash > 0, ring)))
        out.push(`D 66ffff ${r1(x)} ${r1(y)} 20 18`);
    }
  }

  function bossSpot(B) {                           // where the boss stands in the lane, and how tall
    const ph = 300 * ENT(BOSS_KINDS[B.kind].id).scale, feetY = B.y + ph * 0.45;
    return { ph, x: insideLane(laneX(B.x, feetY), BOSS_EDGE), y: Math.max(FAR_Y + 20, laneY(feetY)) };
  }

  function bossLines(out) {
    const B = G.boss;
    if (!B) return;
    const { ph, x, y } = bossSpot(B);
    if (!B.dead && B.maxhp > 0) {
      out.push(`H ff3040 ${r1(x)} ${r1(y)} ${r1(ph + 46)} 260 ${Math.max(0, B.hp / B.maxhp).toFixed(3)}`);
      out.push(`T ffffff ${r1(x)} ${r1(y)} ${r1(ph + 84)} 40 ${Math.max(0, Math.ceil(B.hp)).toLocaleString('en-US')}`);
      out.push(`T ffb0f0 ${r1(x)} ${r1(y)} ${r1(ph + 132)} 48 ${bossName(B)}`);
    }
    if (B.kind === 'praetorian' && window.PRAET && PRAET.idle.img.ok) {
      let a = PRAET.idle, f;
      if (B.dead && PRAET.death.img.ok) { a = PRAET.death; f = Math.min(a.frames - 1, Math.floor((1 - Math.max(0, G.bossKillT) / 1.6) * a.frames)); }
      else if (B.attack && PRAET.attack.img.ok) { a = PRAET.attack; f = Math.floor(B.attackClock * a.fps) % a.frames; }
      else f = Math.floor(B.t * a.fps) % a.frames;
      if (sheetLine(out, a.img, f, x, y, ph, false, 0, false, RING.boss)) return;
    }
    const img = bossPicture(B), path = artPath(img);
    if (!path || !img.width) return;
    const frames = stripFrames(img);
    if (frames > 1 && sheetLine(out, img, Math.floor(B.t * BOSS_FPS) % frames, x, y, ph, false, 0, false, RING.boss)) return;
    out.push(`A ${path} ${r1(x)} ${r1(y)} ${r1(ph)} 0 0 0 0`);
  }

  // The boss's attack: glowing ground or cuts at the squad's row while it warns, then the strike itself.
  const SPOT_DOTS = 14, STREAM_DOTS = 12, CUT_DOTS = 9, CUT_H = 130, CUT_AHEAD = 110;   // ahead of the squad, so first person sees it
  function attackLines(out) {
    const B = G.boss;
    if (!B || B.dead || !B.attack) return;
    const a = BOSS_ATTACKS[B.attack], col = hex(a.col), rowY = playerY(), y = laneY(rowY), p = bossStrike(B);
    const striking = B.attackClock >= a.tele;
    const dot = (x, dy, z, size) => out.push(`D ${col} ${r1(insideLane(x, 8))} ${r1(y + dy)} ${r1(z)} ${r1(size)}`);
    if (a.half) {
      const cx0 = insideLane(laneX(B.attackX, rowY), SQUAD_EDGE), r = laneX(CFG.W / 2 + a.half, rowY) - MID;
      for (let i = 0; i < SPOT_DOTS; i++) {
        const t = i / SPOT_DOTS * 2 * Math.PI + B.attackClock * 2;
        dot(cx0 + Math.cos(t) * r, Math.sin(t) * r * 0.8, 10, striking ? 34 : 22);
      }
      if (!striking) return;
      const boss = bossSpot(B), fromX = boss.x, fromDy = boss.y + 4 - y, mouthZ = boss.ph * 0.6;
      for (let i = 0; i < STREAM_DOTS; i++) {              // a stream from the mouth down to the spot
        const t = i / (STREAM_DOTS - 1) * Math.min(1, p * 2.5);
        dot(fromX + (cx0 - fromX) * t, fromDy * (1 - t), mouthZ * (1 - t * t) + 20 * t, 28 - 10 * t);
      }
      return;
    }
    bossCuts(B).forEach((sx, side) => {
      const x = laneX(sx, rowY), lean = B.attack === 'blades' ? (side ? 1 : -1) : B.attackSide < 0 ? 1 : -1;
      for (let i = 0; i < CUT_DOTS; i++) {                 // an upright crescent, its belly leading
        const t = i / (CUT_DOTS - 1) * 2 - 1;
        dot(x + lean * 40 * t * t, -CUT_AHEAD, 12 + CUT_H * (t + 1) / 2, (striking ? 34 : 18) * (1.1 - 0.6 * t * t));
      }
    });
  }

  function gateLines(out) {
    for (const g of gates) {
      if (!g.live) continue;
      const baseY = g.y + g.h, br = gateRect({ lane: g.lane, y: baseY });
      if (laneY(baseY) < FAR_Y) continue;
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
          out.push(`A ${path} ${r1((x0 + x1) / 2)} ${r1(y + 2)} 84 0 0 0 0 ${(wi * cs / icons.width).toFixed(4)} ${((wi + 1) * cs / icons.width).toFixed(4)}`);
      }
    }
  }

  function tankLines(out) {
    const img = IMGS.tank, path = artPath(img);
    if (!path || !img.width) return;
    const tSc = ENT('vehicle.tank').scale, spread = ENT('vehicle.tank').range || ((EDIT.vehicles && EDIT.vehicles.spread) || 175);
    const th = 96 * tSc, tw = th * img.width / img.height, y = tankY();
    for (const side of [-1, 1]) {
      const x = Math.max(TANK_EDGE, Math.min(LANE_W - TANK_EDGE, squadLaneX() + side * spread * 1.1));
      const pushed = Math.abs(squadLaneX() + side * spread * 1.1 - x);      // no room beside the squad: it drops behind
      out.push(`G ${path} ${r1(x)} ${r1(laneY(y) + Math.min(TANK_DROP, pushed * 1.6))} ${r1(tw)} ${r1(th)} 0`);
    }
  }

  function dotLines(out) {
    const col = hex(WEAPONS[G.weapon] && WEAPONS[G.weapon].col);
    const squadY = laneY(playerY()), muzzleShift = squadLaneX() - laneX(G.px, playerY());   // shots leave the squad as drawn
    let n = 0;
    bullets.each(b => {
      if (n++ >= MAX_BULLETS || laneY(b.y) < FAR_Y) return;
      const y = laneY(b.y), size = Math.max(16, b.r * 3.2), c = b.grenade ? 'ffb040' : col;
      const x = laneX(b.x, b.y) + muzzleShift * Math.max(0, 1 - (squadY - y) / MUZZLE_BLEND);
      if (x < 8 || x > LANE_W - 8) return;                      // past the wall
      out.push(`D ${c} ${r1(x)} ${r1(y)} 30 ${r1(size)}`);
      for (let t = 1; t <= TRAIL; t++)                          // a short tail, so fire reads as a stream
        if (y + t * 17 < squadY) out.push(`D ${c} ${r1(x)} ${r1(y + t * 17)} 30 ${r1(size * (1 - t * 0.24))}`);
    });
    pickups.each(p => out.push(`D ${p.kind === 0 ? '3399ff' : '22ff88'} ${r1(laneX(p.x, p.y))} ${r1(laneY(p.y))} 8 10`));
    for (const r of rollers) out.push(`D ${r.armored ? '5a5a70' : 'a0703c'} ${r1(laneX(r.x, r.y))} ${r1(laneY(r.y))} ${r1(r.size * 0.5)} ${r1(r.size)}`);
    let s = 0;
    splats.each(p => {
      if (s++ >= MAX_SPLATS || !p.spark || laneY(p.y) < FAR_Y) return;
      out.push(`D ${hex(p._col)} ${r1(laneX(p.x, p.y))} ${r1(laneY(p.y))} 20 4`);
    });
  }

  // Labels that live in the world instead of on a HUD panel: the squad's count over the squad, the level and
  // gun over the hive mouth, and a "+6" / "-3" pop whenever the squad changes.
  function labelLines(out) {
    const x = squadLaneX(), y = laneY(playerY());
    if (G.level !== lastLevel) { lastLevel = G.level; lastSquad = G.squad; pops = []; }
    const change = G.squad - lastSquad;
    lastSquad = G.squad;
    if (change) pops.push({ t: G.t, x: x + (Math.random() - 0.5) * 60, y, text: change > 0 ? '+' + change : String(change), col: change > 0 ? 'ffe02a' : 'ff4040' });
    pops = pops.filter(p => G.t >= p.t && G.t - p.t < POP_SECONDS).slice(-4);
    for (const p of pops) {
      const k = (G.t - p.t) / POP_SECONDS;
      out.push(`T ${p.col} ${r1(p.x)} ${r1(p.y)} ${r1(130 + 90 * k)} ${r1(p.text[0] === '+' ? 72 : 46)} ${p.text}`);
    }
    out.push(`T 8ff6ff ${r1(x)} ${r1(y)} 92 40 ${G.squad}`);
    const gun = WEAPONS[G.weapon] ? WEAPONS[G.weapon].name : '';
    out.push(`T d9a6ff ${MID} ${FAR_Y + 6} 330 90 LEVEL ${G.level}`);
    if (gun && !G.boss) out.push(`T ffffff ${MID} ${FAR_Y + 6} 262 60 ${gun}`);
  }

  // Whether a 3D view has the stage. The flat screen comes back for menus, the player's own pause and FORGE; not
  // while the Quest menu or a snapshot holds the game.
  function inPlay(held) {
    const open = id => { const panel = document.getElementById(id); return !!panel && panel.classList.contains('open'); };
    return (G.state === 'play' || G.state === 'boss') && (!G.paused || held) && !open('forge') && !open('spawnTool');
  }

  function frameLines(held) {
    const play = inPlay(held);
    const scroll = (G.scrollT || 0) * CFG.scrollSpd * LANE_PER_SCREEN / tileLen;   // the floor rides with the gates
    const out = [`V ${BOARD.x} ${BOARD.y} ${BOARD.w} ${BOARD.h} ${play ? 1 : 0}`, `F ${scroll.toFixed(4)}`];
    const py = playerY();
    out.push(`P ${r1(squadLaneX())} ${r1(laneY(py))} hose ${play && !G.paused ? 1 : 0}`);
    gateLines(out);
    enemyLines(out);
    bossLines(out);
    attackLines(out);
    squadLines(out);
    tankLines(out);
    dotLines(out);
    labelLines(out);
    out.push(...events);
    events = [];
    return out.join('\n');
  }

  window.QuestScene = {
    inPlay,
    publish(view, held) {
      try {
        sendWorld();
        if (view >= 1 && view <= 3) send.scene(frameLines(!!held));
        else events = [];
      } catch (e) {
        console.warn(`quest scene: ${e && e.message}`);
      }
    },
  };
})();
