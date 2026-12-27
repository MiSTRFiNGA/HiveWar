// ============================================================================
// QUEST BRIDGE: HiVE WAR inside the native Quest app (quest/, package
// com.eric.hivewar.vr). The app runs this page from its own APK assets in a
// WebView and shows it on a big portrait screen in VR. Touch controllers are
// read in native code through the shared QuestPad library (remappable, hold
// both sticks for the menu). Each frame this file pulls the mapped controls
// from window.QuestNative and hands them to the game the way a phone would:
//   right controller = your finger: point at the screen, trigger (or A) taps;
//                      hold the trigger and move to drag-steer; not pointing,
//                      the trigger taps the middle (starts / continues) outside a run
//   left stick       = steer the squad left / right; in the city, up / down glides in to the lead soldier's eyes and back out
//   B / X            = back (codex, save slots)     Y / Menu = pause
//   hold both sticks = the WAR FORGE screen (test_tools.js; game paused): items, spawning, cheats, button menu
// The game also pauses while the headset is not focused.
// Without window.QuestNative (or ?quest for desktop tests) this file does
// nothing, so the desktop and phone builds are unchanged.
// ============================================================================
(function questBridge() {
  'use strict';
  const NATIVE = typeof window.QuestNative === 'object' && window.QuestNative !== null;
  if (!NATIVE && !/[?&]quest\b/.test(location.search)) return;

  const STEER_PX_PER_S = 620;      // full left stick crosses the 540 px lane in under a second
  const STICK_DEADZONE = 0.15, ZOOM_DEADZONE = 0.35;
  const NEUTRAL = Object.freeze({ lx: 0, ly: 0, rx: 0, ry: 0, fire: false, swap: false, item: false, pause: false,
    menu: false, focused: true, view: 0, point: null,
    tap: false, panel: null, room: false, eyes: null, picking: '', buttons: Object.freeze([]) });
  let simState = null;
  // The headset's eyes for the city in VR: [id, left eye's 11 numbers, right eye's 11] (quest/cpp/vr_page.h), or nothing.
  function eyePair(e) {
    if (!Array.isArray(e) || e.length !== 23 || !e.every(Number.isFinite)) return null;
    return { id: e[0], pair: [e.slice(1, 12), e.slice(12)] };
  }

  // Native sends: {"lx":..,"ly":..,"rx":..,"ry":..,"fire":1,"swap":0,"item":0,"pause":0,"menu":0,"focused":1,
  //   "view":0,"fx":0,"fy":0,"px":0.5,"py":0.3,"tap":0,"room":1,"panel":0,"picking":"","buttons":[["Fire","Tap","R Trigger"]]}
  // tap: a trigger, whatever the buttons are set to. panel: how often both sticks were held. picking / buttons: the
  // button menu, sent while the Forge screen is open. Answers go back through QuestNative.forge (quest/cpp/forge_link.h).
  // px/py: where the right controller points on the screen (0..1, y down), -1 when it misses.
  function readNative() {
    try {
      const j = JSON.parse(window.QuestNative.pad());
      const num = v => (Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0);
      const on = v => Number.isFinite(v) && v >= 0 && v <= 1;
      return {
        lx: num(j.lx), ly: num(j.ly), rx: num(j.rx), ry: num(j.ry),
        fire: !!j.fire, swap: !!j.swap, item: !!j.item, pause: !!j.pause, menu: !!j.menu, focused: j.focused !== 0,
        view: j.view >= 1 && j.view <= 3 ? j.view : 0,
        point: on(j.px) && on(j.py) ? { u: j.px, v: j.py } : null,
        tap: !!j.tap, panel: Number.isInteger(j.panel) ? j.panel : null, room: !!j.room, eyes: eyePair(j.eyes),
        picking: j.picking || '', buttons: Array.isArray(j.buttons) ? j.buttons : [],
      };
    } catch (e) { return NEUTRAL; }
  }

  let ctl = NEUTRAL, prev = NEUTRAL, holdPaused = false, lastTs = 0, pressing = false, linked = false, menuShown = '';
  const edge = k => ctl[k] && !prev[k];
  const blocked = () => ctl.menu || !ctl.focused;
  const inRun = () => G.state === 'play' || G.state === 'boss';

  // ---------- the pointer is a finger: synthetic pointer + mouse events at the pointed spot ----------
  function sendPointer(kind, point) {
    const x = point.u * innerWidth, y = point.v * innerHeight;
    const target = document.elementFromPoint(x, y) || cv;
    const init = { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: kind === 'up' ? 0 : 1,
      pointerId: 1, pointerType: 'touch', isPrimary: true };
    target.dispatchEvent(new PointerEvent('pointer' + kind, init));
    target.dispatchEvent(new MouseEvent('mouse' + kind, init));
    if (kind === 'up') target.dispatchEvent(new MouseEvent('click', init));
  }
  // Not pointing at the screen: outside a run the trigger taps the middle (CAMPAIGN on the title, "continue"
  // on the result screens), so the game can be started without aiming. During a run it does nothing.
  const CENTER_TAP = Object.freeze({ u: 0.5, v: 0.485 });
  function tapPoint() { return ctl.point || (inRun() || G.paused ? null : CENTER_TAP); }
  function updatePointer() {
    const tapping = !blocked() && (panelOpen() ? ctl.tap : ctl.fire || ctl.swap);
    const at = tapPoint();
    if (tapping && !pressing && at) { pressing = true; sendPointer('down', at); }
    else if (pressing && tapping && at) sendPointer('move', at);
    else if (pressing && (!tapping || !at)) { pressing = false; sendPointer('up', at || prev.point || CENTER_TAP); }
  }

  function steer(dt) {
    if (!inRun() || G.paused) return;
    // The city: up on the right stick (sent y down) glides in to the lead soldier's eyes, down glides back out. The left stick only steers.
    if (window.CITY3D && Math.abs(ctl.ry) > ZOOM_DEADZONE && Math.abs(ctl.ry) > Math.abs(ctl.rx) * 0.6) CITY3D.view.hold(-ctl.ry, dt);
    if (Math.abs(ctl.lx) < STICK_DEADZONE) return;
    G.px = Math.max(CFG.laneMargin, Math.min(CFG.W - CFG.laneMargin, G.px + ctl.lx * STEER_PX_PER_S * dt));
  }

  // The QuestPad menu and a lost headset focus pause a run; it resumes when both clear (unless you paused it).
  function syncHoldPause() {
    if (blocked() && !holdPaused) { holdPaused = inRun() && !G.paused; if (holdPaused) G.paused = true; }
    else if (!blocked() && holdPaused) { holdPaused = false; G.paused = false; }
  }

  // The Quest screen is phone-shaped and nothing can be dragged wider there: FORGE fills it, with every tab and its X in reach.
  const forgeFit = document.createElement('style');
  forgeFit.textContent = '#forge{left:6px!important;top:6px!important;width:calc(100vw - 12px)!important;min-width:0!important}' +
    '#forgeHead,#forgeTabs{flex-wrap:wrap}';
  document.head.appendChild(forgeFit);

  // The WAR FORGE screen (test_tools.js appears once the page has loaded its saved pictures).
  const SCROLL_PX_PER_S = 900;
  function syncForge(dt) {
    const T = window.HiveTest; if (!T) return;
    if (!linked) {
      linked = true;
      T.setApp({ send: text => { if (window.QuestNative && QuestNative.forge) QuestNative.forge(text); }, state: () => ctl });
    }
    if (ctl.panel !== null && prev.panel !== null && ctl.panel !== prev.panel) {
      const editor = document.querySelector('#forge.open #forgeHead .x'); if (editor) editor.click();
      T.toggle();
    }
    if (!T.isOpen()) return;
    const stick = Math.abs(ctl.ry) > Math.abs(ctl.ly) ? ctl.ry : ctl.ly;
    if (Math.abs(stick) > STICK_DEADZONE) document.getElementById('spawnTool').scrollTop += stick * SCROLL_PX_PER_S * dt;
    const shown = JSON.stringify([ctl.room, ctl.picking, ctl.buttons]);
    if (shown !== menuShown && !pressing) { menuShown = shown; T.redraw(); }
  }

  // FORGE and the spawn tool lie above the canvas, so over them the pointer is a page element instead.
  const dot = document.createElement('div');
  dot.id = 'questPointer';
  dot.style.cssText = 'position:fixed;z-index:99;width:22px;height:22px;margin:-13px 0 0 -13px;border:3px solid #9ff;border-radius:50%;background:rgba(153,255,255,.3);pointer-events:none;display:none';
  document.body.append(dot);
  const panelOpen = () => !!document.querySelector('#forge.open,#spawnTool.open');

  // A cleared level's fireworks burst in the room around you (quest/cpp/fireworks.h); the page keeps their timing and sounds.
  if (NATIVE && typeof window.QuestNative.fireworks === 'function')
    SHOW.remote = r => window.QuestNative.fireworks(`rocket ${r.colour.slice(1)} ${r.size.toFixed(2)} ${r.style} ${r.slot.toFixed(3)}`);
  // The app's sparks outlive the page's rockets: tell it when the next round has begun.
  let wasInRound = false;
  function clearFireworks() {
    const inRound = G.state === 'play' || G.state === 'boss';
    if (inRound && !wasInRound && SHOW.remote) window.QuestNative.fireworks('clear');
    wasInRound = inRound;
  }

  let hot = null;                                    // the Forge button under the pointer
  function drawCursor() {
    const overPanel = !!ctl.point && !blocked() && (panelOpen() || window.CITY);   // the city fills the screen, the canvas only its middle
    const under = overPanel ? document.elementFromPoint(ctl.point.u * innerWidth, ctl.point.v * innerHeight) : null;
    const now = under && under.closest('#spawnTool button');
    if (now !== hot) { if (hot) hot.classList.remove('hot'); if (now) now.classList.add('hot'); hot = now; }
    dot.style.display = overPanel ? 'block' : 'none';
    if (overPanel) { dot.style.left = ctl.point.u * 100 + 'vw'; dot.style.top = ctl.point.v * 100 + 'vh'; dot.style.borderColor = pressing ? '#ffd23f' : '#9ff'; return; }
    if (!ctl.point || blocked()) return;
    const r = cv.getBoundingClientRect();
    const x = (ctl.point.u * innerWidth - r.left) * cv.width / r.width;
    const y = (ctl.point.v * innerHeight - r.top) * cv.height / r.height;
    const s = cv.width / CFG.W;
    cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.lineWidth = 3 * s; cx.strokeStyle = pressing ? '#ffd23f' : '#9ff';
    cx.fillStyle = pressing ? 'rgba(255,210,63,.35)' : 'rgba(153,255,255,.22)';
    cx.beginPath(); cx.arc(x, y, 11 * s, 0, Math.PI * 2); cx.fill(); cx.stroke();
    cx.restore();
  }

  function drawTitleHint() {
    if (G.state !== 'title') return;
    const s = cv.width / CFG.W;
    cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.font = `bold ${Math.round(13 * s)}px system-ui`; cx.textAlign = 'center'; cx.fillStyle = '#9cff57';
    cx.fillText(window.CITY ? 'QUEST: point + trigger = tap · left stick: steer · right stick: zoom · Y pause' : 'QUEST: point + trigger = tap · left stick steers · Y pause', cv.width / 2, cv.height - 26 * s);
    cx.restore();
  }

  // `frame` is the game's global loop; it re-schedules itself by name, so this wraps every later frame.
  const gameFrame = frame;
  // While a 3D view has the stage nobody sees the flat picture, and painting it costs the headset more than the game
  // itself, so it is skipped (in the app only; the desktop test page keeps it).
  const flatDraw = draw, flatToast = drawCodexToast;
  const flatHidden = () => NATIVE && ctl.view >= 1 && ctl.view <= 3 && window.QuestScene && window.QuestScene.inPlay(blocked());
  draw = function questDraw() { if (flatHidden()) deathFx.length = 0; else flatDraw(); };
  drawCodexToast = function questToast() { if (!flatHidden()) flatToast(); };
  frame = function questFrame(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016); lastTs = ts;
    prev = ctl;
    ctl = NATIVE ? readNative() : (simState || NEUTRAL);
    syncHoldPause();
    if (window.CITY3D) {
      CITY3D.eyes = blocked() || panelOpen() ? null : ctl.eyes;
      if (!CITY3D.onVr && NATIVE && typeof window.QuestNative.vr === 'function') CITY3D.onVr = on => window.QuestNative.vr(on);
    }
    if (!blocked()) {
      if (edge('pause') && !panelOpen() && (inRun() || G.paused)) G.paused = !G.paused;
      if (edge('item')) dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    }
    updatePointer();
    steer(dt);
    syncForge(dt);
    gameFrame(ts);
    clearFireworks();
    if (window.QuestScene) window.QuestScene.publish(ctl.view, blocked());   // the 3D views' picture of this frame
    drawTitleHint();
    drawCursor();
  };

  // Desktop test hook: QuestPlay.sim({ fire: true, point: { u: .5, v: .8 }, lx: 1, menu: true }); QuestPlay.sim(null).
  window.QuestPlay = {
    native: NATIVE,
    sim(s) { simState = s ? { ...NEUTRAL, ...s } : null; },
  };
})();
