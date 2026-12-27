// The screens between the fighting: picking a power, the count after a level, the armory, the end of a run and the pause. All are made of the
// same things: dark steel plates in a bone frame, one light that belongs to the screen, and everything arriving with weight.
// They are painted on the game's own 540 x 960 page. The armory keeps the game's own cells, so a tap means what it always meant.
/* global G, CFG, IMGS, PERK_ICON, PERKS, WEAPONS, BAL, cx, cv, scale, perkChoices, AUDIO, announce, debriefRows, debriefTone, ARMORY_COLS, armColX, armColW, armCells, armRowH,
   ARM_TOP, ARM_DEPLOY_Y, weaponOwned, startWeaponPrice, shopPrice, drawRatingBanner, RATING_SHOP_Y, RATING_WIN_Y, RATING_BANNER_H, endlessScore */
const FONT = '"Segoe UI",system-ui,sans-serif', BONE = '#d9cfb4', DIM = '#8d9396', AMBER = '#ffb347', CYAN = '#6fe3ff', GREEN = '#8dff9a', RED = '#ff5a43';
const CARD = { top: 268, step: 176, h: 160, x: 34 };
const POWERS = {
  'Chain Lightning': ['Hits can fork into the bodies nearby', '#b48bff'], 'Drone Escort': ['Two drones circle the squad and shoot', '#6fe3ff'],
  'Orbital Laser': ['A strike from above into the thick of them', '#ff8a4a'], 'Acid Rounds': ['Every hit keeps burning through', '#9dff4f'],
  'Magnet': ['Orbs fly to you from much further', '#ffd35c'], 'Overclock': ['The whole squad fires faster', '#ff5f7a'], 'Shield Matrix': ['Takes the first hits for the squad', '#5cb8ff'],
};
const clamp = v => Math.max(0, Math.min(1, v)), out = v => 1 - (1 - clamp(v)) ** 3, spring = v => { const k = clamp(v); return 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; };
const now = () => performance.now() / 1000;

export function makeScreens({ hook, sound, ready }) {
  const art = {}, pictures = Object.fromEntries(['steel', 'bone'].map(n => { const i = new Image(); i.src = `assets/city/${n}.jpg`; return [n, i]; }));
  let since = { state: '', at: 0 }, motes = [], picked = null;
  const age = () => { if (since.state !== G.state) { since = { state: G.state, at: now() }; motes = []; picked = null; } return now() - since.at; };

  function text(t, x, y, size, color, { align = 'center', weight = 900, italic = false, glow = 0, edge = 0, max = 0 } = {}) {
    cx.textAlign = align; cx.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${FONT}`;
    while (max && size > 9 && cx.measureText(t).width > max) cx.font = `${italic ? 'italic ' : ''}${weight} ${--size}px ${FONT}`;
    if (edge) { cx.lineJoin = 'round'; cx.lineWidth = edge; cx.strokeStyle = '#07090b'; cx.strokeText(t, x, y); }
    if (glow) { cx.shadowColor = color; cx.shadowBlur = glow; }
    cx.fillStyle = color; cx.fillText(t, x, y); cx.shadowBlur = 0;
  }
  // Cast metal letters: light on top, dark in the middle, warm below.
  function title(t, y, size, light, t0) {
    const k = spring(t0 / 0.45); if (k <= 0) return;
    cx.save(); cx.translate(CFG.W / 2, y); cx.scale(k, k); cx.textAlign = 'center'; cx.font = `italic 900 ${size}px ${FONT}`;
    while (cx.measureText(t).width > CFG.W - 50) cx.font = `italic 900 ${--size}px ${FONT}`;
    const g = cx.createLinearGradient(0, -size * 0.75, 0, size * 0.1); [[0, '#ffffff'], [0.42, '#c9ccc8'], [0.5, '#6b6f70'], [0.62, '#b9ad92'], [1, light]].forEach(s => g.addColorStop(...s));
    cx.lineJoin = 'round'; cx.lineWidth = size * 0.24; cx.strokeStyle = '#06080a'; cx.shadowColor = light; cx.shadowBlur = 30; cx.strokeText(t, 0, 0); cx.shadowBlur = 0; cx.fillStyle = g; cx.fillText(t, 0, 0);
    const sweep = ((t0 * 0.45) % 1.6) * CFG.W - CFG.W * 0.55; cx.globalCompositeOperation = 'source-atop';
    cx.restore();
    const w = 210 * k; cx.fillStyle = light; cx.globalAlpha = 0.8; cx.fillRect(CFG.W / 2 - w, y + size * 0.36, w * 2, 2); cx.globalAlpha = 1; cx.fillStyle = '#fff'; cx.fillRect(CFG.W / 2 - w + clamp(sweep / CFG.W + 0.5) * w * 2 - 14, y + size * 0.36, 28, 2);
  }
  // A steel plate in a frame of bone, painted once for each size and kept.
  function plate(x, y, w, h, light, { lit = 0, ribs = true } = {}) {
    const whole = pictures.steel.complete && pictures.steel.naturalWidth && pictures.bone.complete && pictures.bone.naturalWidth, key = [Math.round(w), Math.round(h), ribs, !!whole].join();
    if (!art[key]) {
      const c = art[key] = document.createElement('canvas'), q = 2, g = c.getContext('2d'); c.width = w * q; c.height = h * q; g.scale(q, q);
      const cut = Math.min(16, h * 0.28), shape = (i) => { g.beginPath(); g.moveTo(cut + i, i); g.lineTo(w - i, i); g.lineTo(w - i, h - cut - i); g.lineTo(w - cut - i, h - i); g.lineTo(i, h - i); g.lineTo(i, cut + i); g.closePath(); };
      shape(0); g.fillStyle = '#23211d'; g.fill(); g.save(); shape(0); g.clip(); if (whole) { g.globalAlpha = 0.9; g.drawImage(pictures.bone, 0, 0, 512, 512 * h / w, 0, 0, w, h); g.globalAlpha = 1; }
      if (ribs) for (let i = 8; i < w; i += 13) { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(i, 0, 3, h); g.fillStyle = 'rgba(255,240,210,.16)'; g.fillRect(i + 3, 0, 1.5, h); }
      const old = g.createLinearGradient(0, 0, w, h); old.addColorStop(0, 'rgba(40,30,18,.15)'); old.addColorStop(0.5, 'rgba(24,18,10,.6)'); old.addColorStop(1, 'rgba(60,44,24,.3)'); g.fillStyle = old; g.fillRect(0, 0, w, h);
      g.restore(); const b = h > 70 ? 7 : 3; shape(b); g.fillStyle = '#0b0e11'; g.fill(); g.save(); shape(b); g.clip();
      if (whole) { g.globalAlpha = 0.5; g.drawImage(pictures.steel, 0, 0, 700, 700 * h / w, 0, 0, w, h); g.globalAlpha = 1; }
      const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, 'rgba(150,170,180,.22)'); s.addColorStop(0.25, 'rgba(10,14,18,.35)'); s.addColorStop(1, 'rgba(2,3,5,.82)'); g.fillStyle = s; g.fillRect(0, 0, w, h); g.restore();
      shape(b); g.lineWidth = 1; g.strokeStyle = 'rgba(0,0,0,.9)'; g.stroke(); shape(b + 1.2); g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
    }
    if (lit && light) {                                                // its glow is painted once too: a blur on every frame is slow on a phone
      const name = key + light, pad = 40; let c = art[name];
      if (!c) { c = art[name] = document.createElement('canvas'); c.width = w + pad * 2; c.height = h + pad * 2; const g = c.getContext('2d'); g.shadowColor = light; g.shadowBlur = 30; for (let i = 0; i < 2; i++) g.drawImage(art[key], pad, pad, w, h); }
      const was = cx.globalAlpha; cx.globalAlpha = was * Math.min(1, lit); cx.drawImage(c, x - pad, y - pad); cx.globalAlpha = was;
    }
    cx.drawImage(art[key], x, y, w, h);
    if (light) { const was = cx.globalAlpha; cx.globalAlpha = was * Math.min(1, 0.35 + 0.65 * lit); cx.fillStyle = light; cx.fillRect(x + 20, y + 3, w * 0.24, 2); cx.fillRect(x + w - 20 - w * 0.24, y + h - 5, w * 0.24, 2); cx.globalAlpha = was; }
  }
  // Darkness with a light behind the middle, turning rays and embers going up.
  function room(light, dark, y = 0.4) {
    cx.clearRect(-20, -20, CFG.W + 40, CFG.H + 40);
    const t = now(), back = `radial-gradient(circle at 50% ${Math.round(y * 100)}%, ${light}40, ${light}10 45%, transparent 75%), rgba(5,8,11,${G.state === 'perk' ? dark : 1})`;
    if (veil.dataset.back !== back) { veil.dataset.back = back; veil.style.background = back; }
    cx.save(); cx.globalCompositeOperation = 'lighter';
    cx.translate(CFG.W / 2, CFG.H * y); cx.fillStyle = light; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.07; cx.globalAlpha = 0.035 + 0.02 * Math.sin(t + i * 2); cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(Math.cos(a) * 900, Math.sin(a) * 900); cx.lineTo(Math.cos(a + 0.16) * 900, Math.sin(a + 0.16) * 900); cx.fill(); }
    cx.restore(); cx.save(); cx.globalCompositeOperation = 'lighter';
    if (motes.length < 46) motes.push({ x: Math.random() * CFG.W, y: CFG.H + 10, v: 30 + Math.random() * 90, r: 0.8 + Math.random() * 2, p: Math.random() * 6, t });
    motes = motes.filter(m => m.y - (t - m.t) * m.v > -10);
    for (const m of motes) { cx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 4 + m.p); cx.fillStyle = light; cx.beginPath(); cx.arc(m.x + Math.sin(t + m.p) * 14, m.y - (t - m.t) * m.v, m.r, 0, 7); cx.fill(); }
    cx.restore(); cx.globalAlpha = 1;
  }
  // These screens fill the whole window: a sheet lies behind the page, the page moves to the middle of a tall phone, the round's buttons go.
  const veil = document.createElement('div'); veil.style.cssText = 'position:fixed;inset:0;z-index:1;display:none;pointer-events:none'; document.body.appendChild(veil);
  const BETWEEN = ['perk', 'debrief', 'shop', 'win', 'dead'];
  let open = false, dimmed = false;
  function fit() {
    age();                                                             // every change of screen starts its clock, a second offer too
    const on = ready() && BETWEEN.includes(G.state) && !G.paused;
    const dim = ready() && !!G.paused;                                    // paused: the page stays, the dark reaches the whole window
    if (dim !== dimmed) { dimmed = dim; if (dim) { veil.style.background = 'rgba(4,6,8,.62)'; veil.dataset.back = ''; veil.style.display = 'block'; } else if (!on) veil.style.display = 'none'; }
    if (on) { const free = innerHeight - cv.clientHeight; cv.style.transform = free > 8 ? `translateY(${Math.round(free * 0.42)}px)` : ''; }
    if (on === open) return;
    open = on; veil.style.display = on || dim ? 'block' : 'none'; document.body.classList.toggle('between', on); if (!on) cv.style.transform = '';
  }
  hook('draw', old => () => { fit(); old(); });
  const icon = (sheet, i, x, y, s) => { const im = IMGS[sheet]; if (!im || !im.ok || i === undefined) return false; const c = im.height; cx.drawImage(im.img || im, i * c, 0, c, c, x - s / 2, y - s / 2, s, s); return true; };
  function halo(x, y, r, light, t) {
    cx.save(); cx.translate(x, y); cx.globalCompositeOperation = 'lighter'; const g = cx.createRadialGradient(0, 0, 4, 0, 0, r * 1.25); g.addColorStop(0, light + '99'); g.addColorStop(1, light + '00'); cx.fillStyle = g; cx.fillRect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6);
    cx.strokeStyle = light; for (const [k, w, n, v] of [[1, 2.5, 3, 0.7], [0.84, 1.2, 7, -1.1]]) { cx.lineWidth = w; for (let i = 0; i < n; i++) { const a = t * v + i * 6.283 / n; cx.beginPath(); cx.arc(0, 0, r * k, a, a + 6.283 / n * 0.62); cx.stroke(); } }
    cx.restore();
  }
  // What a power without a picture of its own is shown as.
  function sign(p, x, y, light) {
    cx.save(); cx.translate(x, y); cx.strokeStyle = cx.fillStyle = light; cx.lineWidth = 7; cx.lineCap = 'round'; cx.shadowColor = light; cx.shadowBlur = 14;
    if (p === 'Magnet') { cx.beginPath(); cx.arc(0, -4, 20, Math.PI, 0); cx.lineTo(20, 20); cx.moveTo(-20, -4); cx.lineTo(-20, 20); cx.stroke(); cx.fillStyle = '#fff'; cx.fillRect(-24, 14, 8, 9); cx.fillRect(16, 14, 8, 9); }
    else for (let i = 0; i < 3; i++) { cx.beginPath(); cx.moveTo(-18 + i * 14, -18); cx.lineTo(-4 + i * 14, 0); cx.lineTo(-18 + i * 14, 18); cx.stroke(); }
    cx.restore();
  }

  function powers() {
    const t = age(), u = now(); room(AMBER, 0.72, 0.46);
    title('CHOOSE A POWER', 178, 48, AMBER, t); if (t > 0.3) text('The squad grows stronger', CFG.W / 2, 226, 17, DIM, { weight: 600 });
    perkChoices.forEach((p, i) => {
      const k = out((t - 0.16 - i * 0.11) / 0.38); if (k <= 0) return;
      const [say, light] = POWERS[p] || ['', CYAN], y = CARD.top + i * CARD.step, w = CFG.W - CARD.x * 2, rank = G.perks[p] || 0, beat = 0.35 + 0.25 * Math.sin(u * 2.4 + i * 1.3), on = picked && picked.i === i, gone = picked && !on ? 1 - clamp((u - picked.at) / 0.2) : 1;
      cx.save(); cx.globalAlpha = k * gone; cx.translate((1 - k) * (i % 2 ? 420 : -420), 0); if (on) { const s = 1 + 0.06 * Math.sin(clamp((u - picked.at) / 0.35) * Math.PI); cx.translate(CFG.W / 2, y + CARD.h / 2); cx.scale(s, s); cx.translate(-CFG.W / 2, -y - CARD.h / 2); }
      plate(CARD.x, y, w, CARD.h, light, { lit: on ? 1.6 : beat });
      const ix = CARD.x + 82, iy = y + CARD.h / 2; halo(ix, iy, 58, light, u + i); if (!icon('perkIcons', PERK_ICON[p], ix, iy, 92)) sign(p, ix, iy, light);
      text(p.toUpperCase(), CARD.x + 160, y + 58, 27, '#ffffff', { align: 'left', edge: 5, max: w - 180 }); text(say, CARD.x + 160, y + 86, 16, '#c3cbd0', { align: 'left', weight: 600, max: w - 180 });
      for (let r = 0; r < BAL.perks.maxRank; r++) { const px = CARD.x + 162 + r * 46, next = r === rank; cx.fillStyle = r < rank ? light : next ? light : '#22282d'; cx.globalAlpha = k * gone * (next ? 0.45 + 0.55 * Math.abs(Math.sin(u * 4)) : 1); cx.beginPath(); cx.moveTo(px + 6, y + 110); cx.lineTo(px + 40, y + 110); cx.lineTo(px + 34, y + 122); cx.lineTo(px, y + 122); cx.fill(); }
      cx.globalAlpha = k * gone; text(rank ? 'RANK ' + (rank + 1) : 'NEW', CARD.x + w - 26, y + 122, 15, rank ? BONE : light, { align: 'right' });
      cx.restore(); cx.globalAlpha = 1;
    });
    if (t > 1) { cx.globalAlpha = 0.55 + 0.45 * Math.sin(u * 3); text('TAP ONE', CFG.W / 2, CARD.top + 3 * CARD.step + 34, 17, BONE); cx.globalAlpha = 1; }
  }
  function pick(gy) {
    if (picked || age() < 0.45) return;                                // a thumb still steering must not choose
    const i = Math.floor((gy - CARD.top) / CARD.step), p = perkChoices[i];
    if (i < 0 || !p || (gy - CARD.top) % CARD.step > CARD.h) return;
    picked = { i, at: now() }; AUDIO.sample('perk'); sound.clip('fanfare_weapon', 0.6);
    setTimeout(() => {
      picked = null; if (G.state !== 'perk') return;
      G.perks[p] = Math.min(BAL.perks.maxRank, (G.perks[p] || 0) + 1); announce(p.toUpperCase() + ' ONLINE', (POWERS[p] || [])[1] || CYAN); G.state = G.boss ? 'boss' : 'play';
    }, 380);
  }

  function count() {
    const t = Math.min(G.debriefT, 900), u = now(), rows = debriefRows(), total = rows.find(r => r.big), light = AMBER, x = 34, w = CFG.W - 68; room(light, 0.62, 0.34);
    title('LEVEL ' + (G.mode === 'endless' ? G.loop : G.level - 1), 128, 62, light, t + 0.05); title('CLEARED', 186, 40, light, t - 0.12);
    // The kills: one great number that slams in and climbs.
    const k = clamp((t - 0.35) / 1.1), n = Math.round(total.value * (1 - (1 - k) ** 3)); if (t < 900 && k > 0 && k < 1 && G.debriefLastVal.total !== n) { G.debriefLastVal.total = n; debriefTone(n); }
    if (t > 0.3) { const s = out((t - 0.3) / 0.3), land = k >= 1 ? Math.max(0, 1 - (t - 1.45) / 0.4) : 0; cx.save(); cx.translate(x, 0); cx.scale(Math.max(0.01, s), 1); plate(0, 226, w, 158, light, { lit: 0.4 + land }); cx.restore(); if (s > 0.95) { halo(CFG.W / 2, 300, 64 + land * 40, light, u); text(n.toLocaleString('en-US'), CFG.W / 2, 326, 84 + land * 16, '#ffffff', { edge: 12, glow: 22, italic: true, max: w - 60 }); text('KILLS', CFG.W / 2, 362, 18, AMBER); } }
    const kinds = rows.filter(r => !r.big && r.kind !== undefined).slice(0, 5), most = Math.max(1, ...kinds.map(r => r.value));
    kinds.forEach((r, i) => { const a = out((t - 1.5 - i * 0.12) / 0.4), y = 424 + (5 - kinds.length) * 17 + i * 38; if (a <= 0) return; cx.globalAlpha = a; text(r.label, x + 10, y, 17, '#d5dadc', { align: 'left', weight: 700, max: 176 });
      cx.fillStyle = '#12171b'; cx.fillRect(x + 196, y - 12, 190, 11); const g = cx.createLinearGradient(x + 196, 0, x + 386, 0); g.addColorStop(0, '#7a2416'); g.addColorStop(1, '#ff8a4a'); cx.fillStyle = g; cx.fillRect(x + 196, y - 12, 190 * Math.max(0.03, Math.sqrt(r.value / most)) * a, 11);
      text(Math.round(r.value * a).toLocaleString('en-US'), x + w - 8, y, 19, '#ffffff', { align: 'right' }); cx.globalAlpha = 1; });
    const tiles = [['SOLDIERS', Math.max(0, Math.round(G.squad)), CYAN], ['LIFE ORBS', G.lvlBio || 0, '#5cb8ff'], ['GOLD ORBS', G.lvlOrbs || 0, '#ffd35c'], ['CREDITS', G.lvlCredits || 0, GREEN]], tw = (w - 14) / 2;
    tiles.forEach(([name, value, c], i) => { const a = spring((t - 2.1 - i * 0.14) / 0.35), tx = x + (i % 2) * (tw + 14), y = 622 + Math.floor(i / 2) * 92; if (a <= 0) return; cx.save(); cx.translate(tx + tw / 2, y + 40); cx.scale(a, a); cx.translate(-tx - tw / 2, -y - 40);
      plate(tx, y, tw, 80, c, { lit: 0.35 }); text(Math.round(value * clamp((t - 2.1 - i * 0.14) / 0.6)).toLocaleString('en-US'), tx + tw / 2, y + 44, 34, '#ffffff', { edge: 6, glow: 10 }); text(name, tx + tw / 2, y + 65, 13, c); cx.restore(); });
    if (G.debriefDone) button('ARMORY', 822, AMBER, u); else if (t > 0.8) text('TAP TO SKIP', CFG.W / 2, 872, 14, DIM);
  }
  function button(say, y, light, u) {
    const beat = 0.6 + 0.4 * Math.sin(u * 3.4); plate(50, y, CFG.W - 100, 62, light, { lit: beat }); text(say, CFG.W / 2 - 10, y + 41, 27, '#ffffff', { edge: 5, max: CFG.W - 170 });
    for (let i = 0; i < 3; i++) { cx.globalAlpha = 0.25 + 0.75 * clamp(1 - Math.abs(((u * 2.2) % 4) - i)); cx.strokeStyle = light; cx.lineWidth = 4; const bx = CFG.W - 116 + i * 13; cx.beginPath(); cx.moveTo(bx, y + 21); cx.lineTo(bx + 9, y + 31); cx.lineTo(bx, y + 41); cx.stroke(); } cx.globalAlpha = 1;
  }

  function armory() {
    const t = age(), u = now(), w = armColW(), rowH = armRowH(), h = Math.max(28, rowH - 4), gun = G.meta.startWeapon || 0, lights = [CYAN, AMBER, '#c9a2ff']; room('#5c86a0', 0.9, 0.3);
    title('ARMORY', 74, 46, AMBER, t);
    halo(CFG.W / 2 - 128, 140, 44, AMBER, u); icon('weaponIcons', gun, CFG.W / 2 - 128, 140 + Math.sin(u * 2) * 3, 92); text(WEAPONS[gun].name.toUpperCase(), CFG.W / 2 - 66, 136, 22, '#ffffff', { align: 'left', edge: 5, max: 230 }); text(G.credits.toLocaleString('en-US') + ' CREDITS', CFG.W / 2 - 66, 163, 20, GREEN, { align: 'left', glow: 8 });
    if (G.ratingPending) drawRatingBanner(RATING_SHOP_Y, RATING_BANNER_H);
    ARMORY_COLS.forEach((col, c) => {
      const x = armColX(c), light = lights[c]; text(col.title, x + w / 2, ARM_TOP - 9, 15, light, { glow: 8 });
      armCells(c).forEach((cell, i) => {
        const k = out((t - 0.1 - c * 0.05 - i * 0.025) / 0.3); if (k <= 0) return;
        const y = ARM_TOP + i * rowH; cx.globalAlpha = k;
        if (cell.type === 'gun') {
          const g = cell.gun, owned = weaponOwned(g), on = gun === g, can = owned || G.credits >= startWeaponPrice(g); plate(x, y, w, h, on ? AMBER : owned ? '#a08a5c' : can ? GREEN : '', { lit: on ? 0.9 : 0.1, ribs: false });
          cx.globalAlpha = k * (can ? 1 : 0.4); icon('weaponIcons', g, x + 23, y + h / 2, Math.min(38, h)); text(WEAPONS[g].name, x + 43, y + h * 0.45, 13, on ? '#fff' : '#d5dadc', { align: 'left', weight: 800, max: w - 50 });
          text(on ? 'IN HAND' : owned ? 'OWNED' : startWeaponPrice(g).toLocaleString('en-US'), x + 43, y + h * 0.84, 12, on ? AMBER : owned ? BONE : can ? GREEN : RED, { align: 'left' });
        } else {
          const { it } = cell, rank = G.meta[it.k] || 0, cost = shopPrice(it), full = rank >= it.max, can = !full && G.credits >= cost; plate(x, y, w, h, can ? light : full ? AMBER : '', { lit: can ? 0.35 : 0.1, ribs: false });
          cx.globalAlpha = k * (can || full ? 1 : 0.55); text(it.name, x + 10, y + h * 0.42, 13, '#ffffff', { align: 'left', weight: 800, max: w - 18 }); text(full ? 'FULL' : cost.toLocaleString('en-US'), x + 10, y + h * 0.8, 12, full ? AMBER : can ? GREEN : RED, { align: 'left' });
          const pw = Math.min(8, (w - 70) / it.max); for (let r = 0; r < it.max; r++) { cx.fillStyle = r < rank ? light : '#2a3137'; cx.fillRect(x + w - 9 - (it.max - r) * pw, y + h * 0.62, pw - 1.5, 6); }
        }
        cx.globalAlpha = 1;
      });
    });
    button('DEPLOY  LEVEL ' + G.level, ARM_DEPLOY_Y, AMBER, u);
  }

  function ending(win) {
    const t = age(), u = now(), light = win ? AMBER : RED; room(light, 0.8, 0.36);
    title(win ? 'HIVE PURGED' : 'SQUAD LOST', 262, 60, light, t); const list = [['TIME', Math.max(0, G.endElapsed || 0).toFixed(1) + ' s'], ['KILLS', G.kills.toLocaleString('en-US')], ['CREDITS', Math.max(0, G.credits - G.creditsStart).toLocaleString('en-US')], ['SCORE', endlessScore().toLocaleString('en-US')]], w = (CFG.W - 82) / 2;
    list.forEach(([name, value], i) => { const k = spring((t - 0.35 - i * 0.12) / 0.35), x = 34 + (i % 2) * (w + 14), y = 340 + Math.floor(i / 2) * 106; if (k <= 0) return; cx.save(); cx.translate(x + w / 2, y + 46); cx.scale(k, k); cx.translate(-x - w / 2, -y - 46); plate(x, y, w, 92, light, { lit: 0.3 }); text(value, x + w / 2, y + 52, 34, '#fff', { edge: 6, max: w - 30 }); text(name, x + w / 2, y + 76, 13, BONE); cx.restore(); });
    if (!win && !G.reviveUsed) button('WATCH AD TO REVIVE', 632, CYAN, u);
    if (win && G.ratingPending) drawRatingBanner(RATING_WIN_Y, RATING_BANNER_H);
    text('TAP TO GO BACK TO THE TITLE', CFG.W / 2, 800, 15, DIM);
  }
  function paused() { const u = now(); plate(70, 366, CFG.W - 140, 150, AMBER, { lit: 0.5 + 0.3 * Math.sin(u * 2) }); title('PAUSED', 446, 52, AMBER, 9); text('TAP TO GO ON', CFG.W / 2, 494, 15, BONE); G.pauseHintDrawn = 1; }

  const mine = (name, fn) => hook(name, old => (...a) => { if (!ready()) return old(...a); cx.save(); try { return fn(...a); } finally { cx.restore(); } });
  mine('drawPerks', powers); mine('drawDebrief', count); mine('drawShop', armory); mine('drawEndScreen', ending); mine('drawPausedOverlay', paused);
  hook('pickPerk', old => (gx, clientY) => (ready() ? pick((clientY - cv.getBoundingClientRect().top) / scale) : old(gx, clientY)));
}
