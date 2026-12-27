// Where the street is seen from: the slow glide from high above the squad down to the lead soldier's own eyes, and the two eyes of a
// headset. Zoom 0 is the high view, 1 is first person. Up on the headset's right stick, a finger sliding up, the wheel, W or arrow up zoom in.
import * as THREE from 'three';

/* global G */
export const EYE = { y: 15.5, z: 13, lookZ: -11, fov: 44 };
const SOLDIER_EYE = { y: 2.03, ahead: 0.3, fov: 66, lookDown: 0.045 };
const LEVEL_OUT = 0.6;                                                // until here the view keeps its angle; from here it lifts to the horizon
const STICK_SECONDS = 5, GLIDE_SPEED = 0.45;                          // a held stick takes this long end to end; nothing moves faster than this per second
const SLIDE = { start: 26, full: 0.6 };                               // pixels before a slide counts, and the share of the screen that is the whole way
const VR = { tilt: 0.4, giant: 3 };                                   // high above: the street tips toward you and you are this many times larger
export const LEAD_HIDDEN = 0.82;                                      // from here the lead soldier's head would be in the way

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => x * x * (3 - 2 * x);
const running = () => (G.state === 'play' || G.state === 'boss') && !G.paused;

export function makeView() {
  const camera = new THREE.PerspectiveCamera(EYE.fov, 1, 1, 220), high = new THREE.PerspectiveCamera(EYE.fov, 1, 1, 220);
  const eyes = [0, 1].map(() => { const c = new THREE.PerspectiveCamera(); c.matrixAutoUpdate = false; return c; });
  const rig = new THREE.Matrix4(), from = new THREE.Vector3(), to = new THREE.Vector3(), q = new THREE.Quaternion(), level = new THREE.Quaternion();
  const axis = new THREE.Vector3(1, 0, 0), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), m = new THREE.Matrix4();
  let want = 0, now = 0, held = 0, slide = null;
  const push = by => { want = clamp(want + by); };

  // ---- fingers, mouse and keys ----
  const typing = e => e.target && e.target.closest && e.target.closest('input,textarea,select,#forge,#forgeBtn,#hud,#spawnTool');
  const spot = e => (e.touches ? e.touches[0] : e);
  const begin = e => { slide = typing(e) ? null : { x: spot(e).clientX, y: spot(e).clientY, on: false }; };
  const slideTo = e => {
    if (!slide || !running()) return;
    const { clientX: x, clientY: y } = spot(e), dx = Math.abs(x - slide.x), dy = Math.abs(y - slide.y);
    if (!slide.on && Math.max(dx, dy) < SLIDE.start) return;
    if (dx > dy) { slide = { x, y, on: slide.on }; return; }          // steering: a thumb that drifts a little must not zoom
    if (slide.on) push((slide.y - y) / (innerHeight * SLIDE.full));
    slide = { x, y, on: true };
  };
  const end = () => { slide = null; };
  for (const [name, fn] of [['touchstart', begin], ['touchmove', slideTo], ['touchend', end], ['touchcancel', end], ['mousedown', begin], ['mousemove', slideTo], ['mouseup', end]])
    addEventListener(name, fn, { passive: true });
  addEventListener('wheel', e => { if (running() && !typing(e)) push(-Math.sign(e.deltaY) * 0.07); }, { passive: true });
  const KEYS = { ArrowUp: 1, KeyW: 1, ArrowDown: -1, KeyS: -1 };
  addEventListener('keydown', e => { if (KEYS[e.code] && !typing(e)) held = KEYS[e.code]; });
  addEventListener('keyup', e => { if (KEYS[e.code] === held) held = 0; });
  addEventListener('blur', () => { held = 0; slide = null; });

  return {
    camera, high, eyes, rig,
    get zoom() { return now; },
    get scale() { return 1 + (VR.giant - 1) * (1 - ease(now)); },
    hold: (stick, dt) => push(stick * dt / STICK_SECONDS),            // stick: 1 is fully up
    set(z) { want = now = clamp(z); },
    // camX: where the high camera has drifted to; leadX, leadZ: the lead soldier; back: how far a tall phone screen steps back.
    place(dt, camX, leadX, leadZ, back, shake, vr) {
      if (held) push(held * dt / STICK_SECONDS);
      const step = clamp((want - now) * Math.min(1, dt * 6), -GLIDE_SPEED * dt, GLIDE_SPEED * dt);
      now = Math.abs(want - now) < 0.0005 ? want : now + step;
      const f = 1 - (1 - now) ** 1.6, up = ease(clamp((now - LEVEL_OUT) / (1 - LEVEL_OUT)));
      from.set(camX, EYE.y * back, EYE.z * back); to.set(leadX, SOLDIER_EYE.y, leadZ - SOLDIER_EYE.ahead);
      high.position.copy(from); high.lookAt(camX * 0.8, 0, EYE.lookZ * (1 + (back - 1) * 0.72));
      high.updateMatrixWorld();
      p.lerpVectors(from, to, f);
      camera.position.copy(p);
      camera.quaternion.copy(high.quaternion).slerp(level.setFromAxisAngle(axis, -SOLDIER_EYE.lookDown), up);
      const calm = shake * (1 - 0.8 * now);
      camera.position.x += (Math.random() - 0.5) * calm; camera.position.y += (Math.random() - 0.5) * calm;
      // A wide screen opens up to first person; a tall one already sees far up and down, so it opens less.
      const fov = EYE.fov + (SOLDIER_EYE.fov - EYE.fov) * up, near = clamp(p.distanceTo(to) / 5, 0.08, 1);
      if (fov !== camera.fov || near !== camera.near) { camera.fov = fov; camera.near = near; camera.updateProjectionMatrix(); }
      camera.updateMatrixWorld();
      if (vr) this.placeEyes(vr, near, 1 - up);
      return f;
    },
    // vr: [left, right], each [x, y, z, qx, qy, qz, qw, left, right, up, down]: the eye in metres from where the head started, and the
    // slopes of its picture's edges. The street stays level and still: only the player's head and the slow glide move it.
    placeEyes(vr, near, tilt) {
      const grow = this.scale;
      rig.compose(p, q.setFromAxisAngle(axis, -VR.tilt * tilt), one);
      vr.forEach((e, i) => {
        const c = eyes[i];
        m.compose(to.set(e[0] * grow, e[1] * grow, e[2] * grow), q.set(e[3], e[4], e[5], e[6]), one);
        c.matrixWorld.multiplyMatrices(rig, m); c.matrixWorldInverse.copy(c.matrixWorld).invert();
        c.matrix.copy(c.matrixWorld); c.matrixWorldAutoUpdate = false;
        c.near = near; c.far = 220;
        c.projectionMatrix.makePerspective(e[7] * near, e[8] * near, e[9] * near, e[10] * near, near, c.far);
        c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
      });
    },
  };
}
