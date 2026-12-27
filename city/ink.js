// Words, bars and pictures laid over the street. They are collected while the street is put together and drawn afterwards,
// once on a flat screen and once for each eye in a headset, so in VR a label stands exactly at the thing it belongs to.
import * as THREE from 'three';

const DESIGN_H = 900;                                                 // label sizes are given for a screen this many pixels tall
const FLAT_FOV = 44, FLAT_FOCAL = 1 / Math.tan(FLAT_FOV * Math.PI / 360);
const PANEL = { w: 1600, h: 900, far: 10, drop: 0.09 };               // VR: screen-fixed things hang on a glass this far ahead, a little low

export function makeInk() {
  const canvas = document.createElement('canvas'), g = canvas.getContext('2d'), v = new THREE.Vector3();
  let jobs = [], view = null;
  canvas.id = 'cityInk';

  // A spot in the street -> where it shows in the view being drawn, and how big a label is there.
  function at(x, y, z) {
    v.set(x, y, z).project(view.camera);
    return v.z > 1 || v.z < -1 ? null : { x: view.x + (v.x + 1) / 2 * view.w, y: (1 - v.y) / 2 * view.h, k: view.k };
  }

  function onPanel(job) {
    if (!view.rig) { job(canvas.width, canvas.height); return; }
    const tall = PANEL.far * view.scale / FLAT_FOCAL, unit = 2 * tall / PANEL.h, far = -PANEL.far * view.scale;
    const spot = (px, py) => { v.set((px - PANEL.w / 2) * unit, (PANEL.h / 2 - py) * unit - PANEL.drop * -far, far).applyMatrix4(view.rig); return at(v.x, v.y, v.z); };
    const o = spot(0, 0), r = spot(PANEL.w, 0), d = spot(0, PANEL.h);
    if (!o || !r || !d) return;                                       // looking away from it
    g.save();
    g.transform((r.x - o.x) / PANEL.w, (r.y - o.y) / PANEL.w, (d.x - o.x) / PANEL.h, (d.y - o.y) / PANEL.h, o.x, o.y);
    job(PANEL.w, PANEL.h);
    g.restore();
  }

  function write(text, p, size, fill, edge = '#0b0f14', font = '900', italic = true) {
    if (!p) return;
    const s = Math.max(9, size * p.k);
    g.font = `${italic ? 'italic ' : ''}${font} ${s}px "Segoe UI",system-ui,sans-serif`;
    g.lineWidth = Math.max(2, s * 0.17); g.strokeStyle = edge; g.fillStyle = fill;
    g.strokeText(text, p.x, p.y); g.fillText(text, p.x, p.y);
  }

  function bar(p, w, frac, col) {
    if (!p) return;
    w *= p.k; const h = Math.max(3, 5 * p.k);
    g.fillStyle = 'rgba(8,10,14,.8)'; g.fillRect(p.x - w / 2 - 1, p.y - 1, w + 2, h + 2);
    g.fillStyle = col; g.fillRect(p.x - w / 2, p.y, w * Math.max(0, Math.min(1, frac)), h);
  }

  return {
    canvas, g, write, bar,
    size(w, h) { canvas.width = w; canvas.height = h; },
    // job(at): labels that stand in the street.   panel(job(width, height)): things fixed to the screen.
    street(job) { jobs.push([job, false]); },
    panel(job) { jobs.push([job, true]); },
    // views: [{camera, x, w, h, rig?, scale?}] in canvas pixels; rig (the headset's own frame) marks a VR eye.
    flush(views) {
      g.clearRect(0, 0, canvas.width, canvas.height);
      for (view of views) {
        view.k = view.rig ? view.h * view.camera.projectionMatrix.elements[5] / (DESIGN_H * FLAT_FOCAL) : view.h / DESIGN_H;
        g.save();
        g.beginPath(); g.rect(view.x, 0, view.w, view.h); g.clip();
        g.textAlign = 'center'; g.lineJoin = 'round';
        for (const [job, fixed] of jobs) { if (fixed) onPanel(job); else job(at); }
        g.restore();
      }
      jobs = [];
    },
  };
}
