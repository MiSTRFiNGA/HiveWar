/* Live asset viewer: strips play, drag turns them, the wheel zooms. Self-contained, so any game's asset page can copy it.
     <canvas data-spec='{"label":"In the game","kind":"strip","fps":8,"views":[{"url":"..","angle":0}]}'></canvas>
     AssetViewer.scan(root)                      plays every canvas[data-spec] that is on screen
     AssetViewer.open({name, versions:[spec], start:0})   the large viewer
   kind: strip (square frames side by side), turn (cells are drawn sides, see spec.angles), set (icons), still.
   A drawing only has the sides someone drew: turning picks the nearest one and then turns the flat picture itself. */
(function () {
  'use strict';
  const CSS = `
.av{position:fixed;inset:0;z-index:99;background:#131210;color:#eee;display:flex;flex-direction:column;font:14px/1.4 Segoe UI,sans-serif}
.av-head,.av-foot{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;padding:10px 18px}
.av-head b{font-size:18px}.av-head .av-x{margin-left:auto}
.av button{background:#33312c;color:#eee;border:1px solid #57534a;border-radius:5px;padding:7px 13px;font:inherit;cursor:pointer}
.av button:hover{border-color:#e0a030}.av button[aria-pressed=true]{background:#e0a030;color:#1d1c1a;border-color:#e0a030}
.av button:focus-visible{outline:2px solid #ffd27a;outline-offset:2px}
.av-stage{flex:1;min-height:0;position:relative;touch-action:none;cursor:grab}.av-stage:active{cursor:grabbing}
.av-stage canvas,.av-stage model-viewer{position:absolute;inset:0;width:100%;height:100%}
.av-foot label{display:flex;gap:6px;align-items:center}.av-foot input{accent-color:#e0a030}
.av-note{color:#b9b3a5}.av-frame{font-variant-numeric:tabular-nums;min-width:92px}`;
  const BACKS = { light: '#bdbdbd', dark: '#2b2d33', hive: '#31452f' };
  const SIDE = { 0: 'front', 45: 'front right', 90: 'right side', 135: 'back right', 180: 'back', '-135': 'back left', '-90': 'left side', '-45': 'front left' };
  const MODEL_VIEWER = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';   // loaded only for a real 3D model
  const images = new Map();
  const wrap = a => ((a + 180) % 360 + 360) % 360 - 180;

  function image(url) {
    if (!images.has(url)) { const im = new Image(); im.src = url; images.set(url, im); }
    return images.get(url);
  }
  const ready = im => im.complete && im.naturalWidth > 0;
  function frames(spec, im) {
    const n = im.naturalWidth / im.naturalHeight;
    return (spec.kind === 'strip' || spec.kind === 'turn') && n >= 3 && Math.abs(n - Math.round(n)) < 0.01 ? Math.round(n) : 1;
  }
  const sides = spec => (spec.kind === 'turn' ? spec.angles : spec.views.map(v => v.angle));

  // The drawn side nearest to `yaw`, and how far the flat picture still has to turn.
  function pick(spec, yaw, frame) {
    const drawn = sides(spec);
    let best = 0;
    drawn.forEach((a, i) => { if (Math.abs(wrap(yaw - a)) < Math.abs(wrap(yaw - drawn[best]))) best = i; });
    const im = image(spec.views[spec.kind === 'turn' ? 0 : best].url), n = ready(im) ? frames(spec, im) : 1;
    return { im, n, cell: spec.kind === 'turn' ? best : ((frame % n) + n) % n, rest: wrap(yaw - drawn[best]), side: drawn[best] };
  }

  function paint(canvas, spec, o) {
    const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const cx = canvas.getContext('2d');
    cx.fillStyle = BACKS[o.back] || BACKS.light; cx.fillRect(0, 0, w, h);
    const p = pick(spec, o.yaw, o.frame);
    if (!ready(p.im)) return p;
    const cw = p.im.naturalWidth / p.n, ch = p.im.naturalHeight, s = Math.min(w / cw, h / ch) * 0.94 * o.zoom;
    cx.save();
    cx.translate(w / 2 + o.x * d, h / 2 + o.y * d);
    cx.scale(Math.cos(p.rest * Math.PI / 180) || 0.001, 1);
    cx.imageSmoothingEnabled = s < 2;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(p.im, p.cell * cw, 0, cw, ch, -cw * s / 2, -ch * s / 2, cw * s, ch * s);
    cx.restore();
    return p;
  }

  // ---- thumbnails: one clock plays every strip that is on screen ----
  const visible = new Set();
  const watch = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))));
  function scan(root) {
    for (const c of [...visible]) if (!c.isConnected) { visible.delete(c); watch.unobserve(c); }
    root.querySelectorAll('canvas[data-spec]').forEach(c => { if (!c.avSpec) { c.avSpec = JSON.parse(c.dataset.spec); watch.observe(c); } });
  }
  function tick(ts) {
    if (!box) for (const c of visible) if (c.isConnected) paint(c, c.avSpec, { yaw: 0, frame: Math.floor(ts / 1000 * c.avSpec.fps), zoom: 1, x: 0, y: 0 });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // ---- the large viewer ----
  let box = null;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const button = (text, fn) => { const b = el('button', '', text); b.type = 'button'; b.onclick = fn; return b; };

  function open({ name, versions, start = 0 }) {
    close();
    if (!document.getElementById('av-css')) { const s = el('style'); s.id = 'av-css'; s.textContent = CSS; document.head.append(s); }
    const back = document.activeElement;
    const o = { yaw: 0, frame: 0, zoom: 1, x: 0, y: 0, back: 'light' };
    let spec = versions[start], playing = true, spin = false, speed = 1, clock = 0, last = 0, alive = true;
    box = el('div', 'av'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', name);
    const head = el('div', 'av-head'), stage = el('div', 'av-stage'), foot = el('div', 'av-foot');
    const canvas = el('canvas'), note = el('span', 'av-note'), counter = el('span', 'av-frame');
    const reset = () => Object.assign(o, { yaw: 0, zoom: 1, x: 0, y: 0 });
    const tabs = versions.map((v, i) => button(v.label || 'Picture', () => { spec = versions[i]; clock = 0; reset(); show(); }));
    const x = button('Close', close); x.className = 'av-x';
    head.append(el('b', '', name), ...(versions.length > 1 ? tabs : []), x);
    const play = button('Pause', () => { playing = !playing; sync(); });
    const step = by => { playing = false; clock = Math.floor(clock) + by; sync(); };
    const prev = button('Previous frame', () => step(-1)), next = button('Next frame', () => step(1));
    const rate = el('input'); rate.type = 'range'; rate.min = 0.1; rate.max = 2; rate.step = 0.1; rate.value = 1; rate.oninput = () => { speed = +rate.value; sync(); };
    const rateLabel = el('label', '', 'Speed '), rateText = el('span'); rateLabel.append(rate, rateText);
    const turn = button('Keep turning', () => { spin = !spin; sync(); });
    const zoom = f => { o.zoom = Math.max(0.25, Math.min(16, o.zoom * f)); };
    const backs = button('Background', () => { const k = Object.keys(BACKS); o.back = k[(k.indexOf(o.back) + 1) % k.length]; });
    foot.append(play, prev, next, counter, rateLabel, turn, button('Zoom in', () => zoom(1.4)), button('Zoom out', () => zoom(1 / 1.4)),
      button('Reset view', () => { reset(); spin = false; sync(); }), backs, note);

    function sync() {
      play.textContent = playing ? 'Pause' : 'Play'; rateText.textContent = speed.toFixed(1) + '×';
      turn.setAttribute('aria-pressed', String(spin));
      tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(versions[i] === spec)));
    }
    function show() {
      const model = !!spec.model;
      stage.replaceChildren(canvas);
      if (model && !customElements.get('model-viewer') && !document.getElementById('av-mv')) { const s = el('script'); s.id = 'av-mv'; s.type = 'module'; s.src = MODEL_VIEWER; document.head.append(s); }
      if (model) { const m = document.createElement('model-viewer'); m.src = spec.model; for (const a of ['camera-controls', 'autoplay', 'auto-rotate']) m.setAttribute(a, ''); stage.replaceChildren(m); }
      for (const b of foot.children) if (b !== note) b.hidden = model;
      const drawn = model ? [] : [...new Set(sides(spec).map(a => SIDE[a] || a + '°'))];
      const missing = ['front', 'right side', 'back', 'left side'].filter(s => !drawn.includes(s));
      note.textContent = model ? 'Drag to turn, wheel to zoom.'
        : `Drag to turn, wheel to zoom, hold Shift to move. Drawn from: ${drawn.join(', ')}.${missing.length ? ` Not drawn: ${missing.join(', ')}.` : ''}`;
      sync();
    }
    function frame(ts) {
      if (!alive) return;
      const dt = Math.min(0.1, (ts - last) / 1000 || 0); last = ts;
      if (playing) clock += dt * spec.fps * speed;
      if (spin) o.yaw = wrap(o.yaw + dt * 60);
      if (!spec.model) {
        o.frame = Math.floor(clock);
        const p = paint(canvas, spec, o), moves = p.n > 1 && spec.kind === 'strip';
        counter.textContent = moves ? `Frame ${p.cell + 1} of ${p.n}` : 'Still picture';
        for (const b of [play, prev, next, rateLabel]) b.hidden = !moves;
      }
      requestAnimationFrame(frame);
    }
    const held = new Map();
    let pinch = 0;
    stage.onpointerdown = e => { if (spec.model) return; stage.setPointerCapture(e.pointerId); held.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; };
    stage.onpointermove = e => {
      const was = held.get(e.pointerId); if (!was) return;
      held.set(e.pointerId, [e.clientX, e.clientY]);
      if (held.size === 2) {                                   // two fingers: pinch to zoom
        const [a, b] = [...held.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (pinch) zoom(d / pinch); pinch = d; return;
      }
      const dx = e.clientX - was[0], dy = e.clientY - was[1];
      if (e.shiftKey || e.buttons === 4) { o.x += dx; o.y += dy; } else { o.yaw = wrap(o.yaw + dx * 0.6); if (o.zoom > 1) o.y += dy; }
    };
    stage.onpointerup = stage.onpointercancel = e => { held.delete(e.pointerId); pinch = 0; };
    stage.addEventListener('wheel', e => { if (!spec.model) { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15); } }, { passive: false });
    const key = e => {
      if (e.key === 'Escape') close();
      else if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); playing = !playing; sync(); }
      else if (e.key === 'ArrowLeft') o.yaw = wrap(o.yaw - 15); else if (e.key === 'ArrowRight') o.yaw = wrap(o.yaw + 15);
      else if (e.key === '+' || e.key === '=') zoom(1.2); else if (e.key === '-') zoom(1 / 1.2);
    };
    document.addEventListener('keydown', key);
    box.avClose = () => { alive = false; document.removeEventListener('keydown', key); if (back && back.isConnected) back.focus(); };
    box.append(head, stage, foot); document.body.append(box); show(); x.focus();
    requestAnimationFrame(frame);
  }
  function close() { if (box) { box.avClose(); box.remove(); box = null; } }

  window.AssetViewer = { scan, open, close };
})();
