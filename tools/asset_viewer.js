/* Asset viewer: one full-window viewer for every game's asset review page. Self-contained (its own CSS); the same file
   in Skull Crush, HiVE WAR and HiVE SWARM.   AssetViewer.open({ title, versions | image | glb | effect })
     versions  [{ label, dirs: { s: url, se: url, ... }, frames, fps, cells }], start: which one first. Drawn art:
             frames = square frames side by side in each picture; cells = the sides drawn side by side in one picture.
             Drag turns it through the directions that exist and the compass names the missing ones; nothing is faked.
     image   a still: drag moves it
     glb     a 3D model (needs <model-viewer>): drag turns it; its animations play in a loop
     effect  a page that plays an in-game effect: drag tilts and turns it
   Everywhere: wheel, pinch or + and - zoom; two fingers, right-drag or Shift-drag move it; Esc or Close shuts it.
   Animations: Space plays and pauses, comma and full stop step one frame, left and right arrows turn. */
(function () {
  const COMPASS = ['s', 'se', 'e', 'ne', 'n', 'nw', 'w', 'sw'];   // the order you meet them turning on the spot
  const SIDE = { s: 'front', se: 'front right', e: 'right', ne: 'back right', n: 'back', nw: 'back left', w: 'left', sw: 'front left' };
  const MIN_ZOOM = 0.2, MAX_ZOOM = 20, STEP = 1.25, TILT_PER_PX = 0.4, MAX_TILT = 85, PX_PER_TURN = 70;
  const TURN_EVERY_S = 0.6;
  const BACKS = ['#100f0e', '#bdbdbd', '#31452f'];   // dark, light, and the green of the games' floors
  const MODEL_FRAME_S = 1 / 24, MIN_SPEED = 0.1, MAX_SPEED = 2;
  const CSS = `
.av{position:fixed;inset:0;z-index:9999;background:#100f0ef7;color:#eee;display:flex;flex-direction:column;font:15px/1.4 Segoe UI,system-ui,sans-serif}
.av-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 16px;background:#1d1c1a;border-bottom:1px solid #3a3733}
.av-bar b{font-size:18px;margin-right:auto}
.av-bar button,.av-bar select{background:#2a2926;color:#eee;border:1px solid #555;border-radius:5px;min-height:38px;min-width:38px;padding:6px 12px;font:inherit;cursor:pointer}
.av-bar button:hover{border-color:#e0a030}.av :focus-visible{outline:2px solid #e0a030;outline-offset:2px}
.av-bar button[aria-pressed=true]{background:#e0a030;color:#111;border-color:#e0a030}
.av-bar button:disabled{color:#777;border-style:dashed;text-decoration:line-through;cursor:not-allowed}
.av-set{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.av-stage{flex:1;min-height:0;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;perspective:1400px;cursor:grab;touch-action:none}
.av-stage>*{user-select:none;-webkit-user-select:none}
.av-stage img,.av-stage canvas{width:80%;height:80%;object-fit:contain;pointer-events:none}
.av-stage iframe{border:0;width:min(75vh,92vw);height:min(75vh,92vw);pointer-events:none}
.av-stage model-viewer{width:100%;height:100%;background:#8d8a85}
.av-hint{padding:6px 16px;color:#bbb;font-size:13px}.av-miss{color:#f0c040}
@media (max-width:700px){.av-bar{padding:8px;gap:6px}.av-bar b{width:100%;font-size:16px}}`;

  function el(tag, props, ...kids) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  }
  const button = (text, onclick, label) => el('button', { type: 'button', textContent: text, onclick, ...(label ? { ariaLabel: label, title: label } : {}) });
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const group = (...kids) => el('span', { className: 'av-set' }, ...kids);

  // One transform for everything but models. `drag` is what one finger does: 'move', 'tilt', or a function (dx) of the
  // pixels moved since the press.
  function transformable(stage, node, drag) {
    const home = { zoom: 1, x: 0, y: 0, tilt: 0, spin: 0 };
    const fingers = new Map();
    let at = home, from = null;
    const apply = next => {
      at = next;
      node.style.transform = `translate(${at.x}px,${at.y}px) scale(${at.zoom}) rotateX(${at.tilt}deg) rotateZ(${at.spin}deg)`;
    };
    const zoom = k => apply({ ...at, zoom: clamp(at.zoom * k, MIN_ZOOM, MAX_ZOOM) });
    const hold = () => {
      const p = [...fingers.values()], [a, b = a] = p;
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, apart: Math.hypot(a.x - b.x, a.y - b.y), n: p.length };
    };
    const restart = moving => { from = fingers.size ? { ...hold(), at, moving } : null; };
    stage.onwheel = e => { e.preventDefault(); zoom(e.deltaY < 0 ? STEP : 1 / STEP); };
    stage.oncontextmenu = e => e.preventDefault();
    stage.onpointerdown = e => {
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      stage.setPointerCapture(e.pointerId);
      restart(e.button === 2 || e.shiftKey);
      if (typeof drag === 'function') drag(null);
    };
    stage.onpointermove = e => {
      if (!fingers.has(e.pointerId)) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const now = hold(), dx = now.x - from.x, dy = now.y - from.y, was = from.at;
      if (now.n > 1) apply({ ...was, x: was.x + dx, y: was.y + dy, zoom: clamp(was.zoom * now.apart / Math.max(1, from.apart), MIN_ZOOM, MAX_ZOOM) });
      else if (from.moving || drag === 'move') apply({ ...was, x: was.x + dx, y: was.y + dy });
      else if (drag === 'tilt') apply({ ...was, spin: was.spin - dx * TILT_PER_PX, tilt: clamp(was.tilt - dy * TILT_PER_PX, -MAX_TILT, MAX_TILT) });
      else drag(dx);
    };
    stage.onpointerup = stage.onpointercancel = e => {
      fingers.delete(e.pointerId);
      restart(true);      // the finger left after a pinch keeps moving the picture, it does not suddenly turn it
    };
    return group(button('−', () => zoom(1 / STEP), 'Zoom out'), button('+', () => zoom(STEP), 'Zoom in'), button('Reset', () => apply(home)));
  }

  /* Play, pause, speed and frame step. `a` = { playing(), play(), pause(), step(n), speed(k) } */
  function playControls(a) {
    const play = button('', () => { if (a.playing()) a.pause(); else a.play(); show(); });
    const show = () => { play.textContent = a.playing() ? 'Pause' : 'Play'; };
    const step = n => () => { a.pause(); a.step(n); show(); };
    const speed = el('input', { type: 'range', min: MIN_SPEED, max: MAX_SPEED, step: 0.1, value: 1, ariaLabel: 'Speed' });
    const says = el('span', { textContent: '1×' });
    speed.oninput = () => { a.speed(+speed.value); says.textContent = `${speed.value}×`; };
    show();
    return { bar: group(button('◀|', step(-1), 'One frame back'), play, button('|▶', step(1), 'One frame on'), 'Speed', speed, says),
      keys: { ' ': () => play.click(), ',': step(-1), '.': step(1) } };
  }

  function sprite(stage, asset) {
    const canvas = el('canvas', {}), frames = asset.frames || 1, pen = canvas.getContext('2d');
    const cells = asset.cells, columns = cells ? cells.length : frames;
    const have = COMPASS.filter(d => (cells ? cells.includes(d) : asset.dirs[d]));
    const names = have.length ? have : [''];          // '' = a picture whose name gives no direction
    const missing = COMPASS.filter(d => !have.includes(d));
    const sheet = cells && Object.values(asset.dirs)[0];
    const pictures = Object.fromEntries(names.map(d => [d, Object.assign(new Image(), { src: sheet || asset.dirs[d], onload: draw })]));
    const count = el('span', {}), compass = Object.fromEntries(COMPASS.map(d => {
      const b = button(d.toUpperCase(), () => face(d), SIDE[d] + (have.includes(d) ? '' : ': not drawn yet'));
      b.disabled = !have.includes(d);
      return [d, b];
    }));
    const animated = frames > 1, turnable = names.length > 1;
    let dir = names[0], frame = 0, speed = 1, playing = animated, spinning = false, spun = 0, last = 0, turnFrom = 0, request = 0;

    function draw() {
      const im = pictures[dir];
      if (!im.complete || !im.naturalWidth) return;
      const w = im.naturalWidth / columns, column = cells ? cells.indexOf(dir) : Math.floor(frame);
      const k = animated || turnable ? Math.max(1, Math.floor(1024 / Math.max(w, im.naturalHeight))) : 1;
      canvas.width = w * k;                            // enlarged here without smoothing, so zooming shows real pixels
      canvas.height = im.naturalHeight * k;
      pen.imageSmoothingEnabled = false;
      pen.drawImage(im, column * w, 0, w, im.naturalHeight, 0, 0, canvas.width, canvas.height);
      canvas.dataset.shows = `${dir}:${column}`;
      count.textContent = animated ? `Frame ${column + 1} of ${frames}` : '';
    }
    function face(d) {
      dir = d;
      for (const c of COMPASS) compass[c].setAttribute('aria-pressed', String(c === dir));
      draw();
    }
    const sideAt = i => names[((i % names.length) + names.length) % names.length];
    const turn = n => face(sideAt(names.indexOf(dir) + n));
    const step = n => { frame = (Math.floor(frame) + n + frames) % frames; draw(); };
    function tick(t) {
      const dt = last ? (t - last) / 1000 : 0, before = Math.floor(frame);
      last = t;
      if (playing) frame = (frame + dt * (asset.fps || 8) * speed) % frames;
      if (Math.floor(frame) !== before) draw();
      spun = spinning ? spun + dt : 0;
      if (spun >= TURN_EVERY_S) { spun = 0; turn(1); }
      request = requestAnimationFrame(tick);
    }
    stage.append(canvas);
    face(dir);
    const zoom = transformable(stage, canvas, !turnable ? 'move' : dx => {
      if (dx === null) turnFrom = names.indexOf(dir); else face(sideAt(turnFrom + Math.round(dx / PX_PER_TURN)));
    });
    const bars = [];
    let keys = {};
    if (animated || have.length) bars.push(group(...COMPASS.map(d => compass[d])));
    if (turnable) {
      const spin = button('Keep turning', () => { spinning = !spinning; spin.setAttribute('aria-pressed', String(spinning)); });
      bars.push(spin);
      keys = { ArrowLeft: () => turn(-1), ArrowRight: () => turn(1) };
    }
    if (animated) {
      const p = playControls({ playing: () => playing, play: () => { playing = true; }, pause: () => { playing = false; }, step, speed: k => { speed = k; } });
      bars.push(p.bar, count);
      keys = { ...keys, ...p.keys };
    }
    if (animated || turnable) request = requestAnimationFrame(tick);
    const note = !have.length ? (animated ? 'Only one picture, and its name gives no direction, so every angle but this one is missing.' : '')
      : missing.length ? `Not drawn: ${missing.map(d => SIDE[d]).join(', ')}.` : 'All 8 directions are drawn.';
    return { bars: [...bars, zoom], keys, note, stop: () => cancelAnimationFrame(request),
      hint: `${turnable ? 'Drag to turn it.' : 'Drag to move it.'} Wheel or pinch to zoom, two fingers or right-drag to move.` };
  }

  function model(stage, asset) {
    const viewer = el('model-viewer', {}), state = group('Loading…'), keys = {};
    for (const [k, v] of Object.entries({ src: asset.glb, 'camera-controls': '', 'shadow-intensity': 1, 'min-camera-orbit': 'auto 0deg auto',
      'max-camera-orbit': 'auto 180deg auto', 'min-field-of-view': '5deg', 'interaction-prompt': 'none', 'touch-action': 'none' })) viewer.setAttribute(k, v);
    viewer.addEventListener('error', () => { state.textContent = 'This model could not be loaded.'; });
    viewer.addEventListener('load', () => {
      const clips = viewer.availableAnimations;
      if (!clips.length) { state.textContent = 'This model has no animations.'; return; }
      const wrap = t => ((t % viewer.duration) + viewer.duration) % viewer.duration;
      const p = playControls({ playing: () => !viewer.paused, play: () => viewer.play(), pause: () => viewer.pause(),
        step: n => { viewer.currentTime = wrap(viewer.currentTime + n * MODEL_FRAME_S); }, speed: k => { viewer.timeScale = k; } });
      const list = el('select', { ariaLabel: 'Animation' }, ...clips.map(c => el('option', { value: c, textContent: c })));
      list.onchange = () => { viewer.animationName = list.value; };
      viewer.animationName = clips[0];
      viewer.play();
      p.bar.children[1].textContent = 'Pause';
      Object.assign(keys, p.keys);
      state.replaceChildren(list, p.bar);
    });
    stage.append(viewer);
    const spin = button('Keep turning', () => { spin.setAttribute('aria-pressed', String(viewer.toggleAttribute('auto-rotate'))); });
    return { bars: [state, spin, group(button('−', () => viewer.zoom(-2), 'Zoom out'), button('+', () => viewer.zoom(2), 'Zoom in'))], keys,
      hint: 'Drag to turn it, wheel or pinch to zoom, two fingers or right-drag to move.' };
  }

  function flat(stage, node, drag, hint) {
    stage.append(node);
    return { bars: [transformable(stage, node, drag)], keys: {}, hint };
  }

  function build(stage, asset) {
    if (asset.glb) return model(stage, asset);
    if (asset.dirs) return sprite(stage, asset);
    if (asset.effect) return flat(stage, el('iframe', { src: asset.effect, title: asset.title }), 'tilt',
      'Plays in a loop. Drag to tilt and turn the board, wheel or pinch to zoom, two fingers or right-drag to move.');
    return flat(stage, el('img', { src: asset.image, alt: asset.title }), 'move', 'Drag to move it. Wheel or pinch to zoom.');
  }

  function open(asset) {
    if (!document.getElementById('av-css')) document.head.append(el('style', { id: 'av-css', textContent: CSS }));
    const before = document.activeElement, versions = asset.versions || [asset];
    const bar = el('div', { className: 'av-bar' }), hint = el('div', { className: 'av-hint' });
    const tabs = versions.length < 2 ? [] : versions.map((v, i) => button(v.label, () => { show(i); tabs[i].focus(); }));
    let view = null, stage = el('div'), back = 0;
    const paint = () => { stage.style.background = BACKS[back]; };
    const backdrop = button('Background', () => { back = (back + 1) % BACKS.length; paint(); });
    const box = el('div', { className: 'av', role: 'dialog', ariaModal: 'true', ariaLabel: asset.title, tabIndex: -1 }, bar, stage, hint);

    function show(i) {
      view?.stop?.();
      const fresh = el('div', { className: 'av-stage' });
      stage.replaceWith(fresh);
      stage = fresh;
      paint();
      view = build(stage, { title: asset.title, ...versions[i] });
      tabs.forEach((t, k) => t.setAttribute('aria-pressed', String(k === i)));
      bar.replaceChildren(el('b', { textContent: asset.title }), ...tabs, ...view.bars, backdrop, button('Close', close));
      hint.replaceChildren(view.hint, view.note ? el('div', { className: 'av-miss', textContent: view.note }) : '');
    }
    function key(e) {
      if (e.key === 'Escape') { close(); return; }
      const typing = e.target instanceof HTMLElement && e.target.closest('input,select') || (e.key === ' ' && e.target instanceof HTMLButtonElement);
      if (typing || !view.keys[e.key]) return;
      e.preventDefault();
      view.keys[e.key]();
    }
    function close() {
      view.stop?.();
      box.remove();
      document.removeEventListener('keydown', key);
      if (before?.isConnected) before.focus();
    }
    show(Math.max(0, asset.start || 0));
    document.addEventListener('keydown', key);
    document.body.append(box);
    box.focus();
  }

  window.AssetViewer = { open, COMPASS };
})();
