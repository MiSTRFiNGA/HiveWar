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
//   left stick       = steer the squad left / right
//   B / X            = back (codex, save slots)     Y / Menu = pause
//   hold both sticks = QuestPad menu (game paused; cheat rows apply here)
// The game also pauses while the headset is not focused.
// Without window.QuestNative (or ?quest for desktop tests) this file does
// nothing, so the desktop and phone builds are unchanged.
// ============================================================================
(function questBridge() {
  'use strict';
  const NATIVE = typeof window.QuestNative === 'object' && window.QuestNative !== null;
  if (!NATIVE && !/[?&]quest\b/.test(location.search)) return;

  const STEER_PX_PER_S = 620;      // full left stick crosses the 540 px lane in under a second
  const STICK_DEADZONE = 0.15;
  const CHEAT_SQUAD_FLOOR = 10;    // "never drops below" squad for the lives cheat
  const CHEAT_BIG_SQUAD = 60;
  const CHEAT_CREDITS = 999999;
  const NEUTRAL = Object.freeze({ lx: 0, ly: 0, rx: 0, ry: 0, fire: false, swap: false, item: false, pause: false,
    menu: false, focused: true, view: 0, point: null, cheats: Object.freeze({}), give: Object.freeze({ weapons: 0, perks: 0 }) });
  let simState = null;

  // Native sends: {"lx":..,"ly":..,"rx":..,"ry":..,"fire":1,"swap":0,"item":0,"pause":0,"menu":0,"focused":1,
  //   "view":0,"fx":0,"fy":0,"px":0.5,"py":0.3,"cheats":{"lives":0,"god":0,"ammo":0,"onehit":0,"kit":0,"forge":0,"spawn":0},
  //   "give":{"weapons":0,"perks":0}}   (give: one bit per QuestPad "Give" row)
  // px/py: where the right controller points on the screen (0..1, y down), -1 when it misses.
  function readNative() {
    try {
      const j = JSON.parse(window.QuestNative.pad());
      const num = v => (Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0);
      const on = v => Number.isFinite(v) && v >= 0 && v <= 1;
      const c = j.cheats || {};
      return {
        lx: num(j.lx), ly: num(j.ly), rx: num(j.rx), ry: num(j.ry),
        fire: !!j.fire, swap: !!j.swap, item: !!j.item, pause: !!j.pause, menu: !!j.menu, focused: j.focused !== 0,
        view: j.view >= 1 && j.view <= 3 ? j.view : 0,
        point: on(j.px) && on(j.py) ? { u: j.px, v: j.py } : null,
        cheats: { lives: !!c.lives, god: !!c.god, ammo: !!c.ammo, onehit: !!c.onehit, kit: !!c.kit, forge: !!c.forge, spawn: !!c.spawn },
        give: { weapons: (j.give && j.give.weapons) | 0, perks: (j.give && j.give.perks) | 0 },
      };
    } catch (e) { return NEUTRAL; }
  }

  let ctl = NEUTRAL, prev = NEUTRAL, holdPaused = false, lastTs = 0, pressing = false, forgeInvincibleWas = null, spawnRow = false;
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
    const tapping = !blocked() && (ctl.fire || ctl.swap);
    const at = tapPoint();
    if (tapping && !pressing && at) { pressing = true; sendPointer('down', at); }
    else if (pressing && tapping && at) sendPointer('move', at);
    else if (pressing && (!tapping || !at)) { pressing = false; sendPointer('up', at || prev.point || CENTER_TAP); }
  }

  function steer(dt) {
    if (!inRun() || G.paused || Math.abs(ctl.lx) < STICK_DEADZONE) return;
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

  // FORGE keeps its open/close functions private to its own script, so its round button is the way in.
  function setForge(open) {
    const panel = document.getElementById('forge'), button = document.getElementById('forgeBtn');
    if (!panel || !button) { console.warn('quest: FORGE is not on this page'); return; }
    if (panel.classList.contains('open') !== open) button.click();
  }

  function applyCheats() {
    const c = ctl.cheats;
    if (window.FORGE_DBG) {
      if (c.god && forgeInvincibleWas === null) { forgeInvincibleWas = !!FORGE_DBG.invincible; FORGE_DBG.invincible = true; }
      else if (!c.god && forgeInvincibleWas !== null) { FORGE_DBG.invincible = forgeInvincibleWas; forgeInvincibleWas = null; }
    }
    if (inRun()) {
      if (c.lives) G.squad = Math.max(G.squad, CHEAT_SQUAD_FLOOR);
      if (c.ammo) G.squad = Math.max(G.squad, CHEAT_BIG_SQUAD);
      if (c.onehit) enemies.each(e => { if (e.hp > 1) e.hp = 1; });
    }
    if (c.kit) G.credits = Math.max(G.credits || 0, CHEAT_CREDITS);
    // The FORGE row opens the game editor on the flat screen (3D views step aside while it is open)
    // and closes it again when switched off. Only the switch's edges act, so FORGE's own X still works.
    const forgeWas = !!(prev.cheats && prev.cheats.forge);
    if (!!c.forge !== forgeWas) setForge(!!c.forge);
    // Test tools (test_tools.js): the spawn screen opens on the flat screen too, and the "Give" rows are live switches.
    if (window.HiveTest) {
      if (!!c.spawn !== spawnRow) { spawnRow = !!c.spawn; HiveTest.open(spawnRow); }
      HiveTest.give(ctl.give.weapons, ctl.give.perks);
    }
  }

  // FORGE and the spawn tool lie above the canvas, so over them the pointer is a page element instead.
  const dot = document.createElement('div');
  dot.id = 'questPointer';
  dot.style.cssText = 'position:fixed;z-index:99;width:22px;height:22px;margin:-13px 0 0 -13px;border:3px solid #9ff;border-radius:50%;background:rgba(153,255,255,.3);pointer-events:none;display:none';
  document.body.append(dot);
  const panelOpen = () => !!document.querySelector('#forge.open,#spawnTool.open');

  function drawCursor() {
    const overPanel = !!ctl.point && !blocked() && panelOpen();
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
    cx.fillText('QUEST: point + trigger = tap · left stick steers · Y pause', cv.width / 2, cv.height - 44 * s);
    cx.fillText('hold both sticks = controls + cheats', cv.width / 2, cv.height - 26 * s);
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
    if (!blocked()) {
      if (edge('pause') && (inRun() || G.paused)) G.paused = !G.paused;
      if (edge('item')) dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    }
    updatePointer();
    steer(dt);
    applyCheats();
    gameFrame(ts);
    if (window.QuestScene) window.QuestScene.publish(ctl.view, blocked());   // the 3D views' picture of this frame
    drawTitleHint();
    drawCursor();
  };

  // Desktop test hook: QuestPlay.sim({ fire: true, point: { u: .5, v: .8 }, lx: 1, menu: true }); QuestPlay.sim(null).
  window.QuestPlay = {
    native: NATIVE,
    sim(s) { simState = s ? { ...NEUTRAL, ...s, cheats: { ...(s.cheats || {}) } } : null; },
  };
})();
