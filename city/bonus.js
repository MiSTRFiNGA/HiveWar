// Running through a barrier: it bursts, light climbs around the squad, new soldiers drop out of the sky one after another, and the screen
// says in big letters what was really won or lost. It reads the squad before and after the game's own rule, so it can never promise too much.
import * as THREE from 'three';

/* global G, CFG, WEAPONS, IMGS */
const LIFE = 2.7, SHARDS = 150, SHARD_LIFE = 1.5, MOTES = 46;
const DROP = { gap: 0.045, fall: 0.34, high: 7 };                     // new soldiers: seconds between two, seconds each falls, metres up
const LOOKS = {
  more: { light: '#37b4ff', words: '#8fe0ff', edge: '#062a47', sound: 'gate_more' },
  weapon: { light: '#ffb52e', words: '#ffd76a', edge: '#3d2203', sound: 'gate_weapon' },
  less: { light: '#ff2f16', words: '#ff6a4c', edge: '#3a0903', sound: 'gate_less' },
  same: { light: '#8fa3b0', words: '#d6e2ea', edge: '#1b242b', sound: null },
};
const roll = (a, b) => a + Math.random() * (b - a), clamp = x => Math.max(0, Math.min(1, x));
const out = x => 1 - (1 - clamp(x)) ** 3;
const soldiers = n => (Math.abs(n) === 1 ? 'SOLDIER' : 'SOLDIERS');

// What the barrier really did -> the words for it. before, after: {squad, weapon}.
export function verdict(gate, before, after, squadMax) {
  if (gate.kind.startsWith('wpn')) {
    const same = before.weapon === after.weapon;
    return { look: 'weapon', big: WEAPONS[after.weapon].name.toUpperCase(), small: same ? 'ALREADY YOURS' : 'NEW WEAPON', icon: after.weapon, from: before.squad, to: after.squad };
  }
  const won = after.squad - before.squad, full = after.squad >= squadMax && (gate.kind === 'mul' ? gate.val > 1 : gate.val > won);
  if (!won) return { look: 'same', big: full ? 'SQUAD FULL' : 'NO CHANGE', small: '', from: before.squad, to: after.squad };
  const count = (won > 0 ? '+' : '−') + Math.abs(won), times = gate.kind === 'mul' && won > 0;
  return { look: won > 0 ? 'more' : 'less', big: times ? '×' + gate.val : count, small: (times ? count + ' ' : '') + soldiers(won) + (full ? ' · SQUAD FULL' : ''), from: before.squad, to: after.squad };
}

function beamPicture() {                                              // a curtain of light, bright at the foot
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 256; c.height = 128;
  for (let x = 0; x < 256; x += 2) {
    const f = g.createLinearGradient(0, 128, 0, 128 * roll(0, 0.55)), a = roll(0.12, 0.75);
    f.addColorStop(0, `rgba(255,255,255,${a})`); f.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = f; g.fillRect(x, 0, 2, 128);
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping;
  return t;
}

export function makeBonus({ scene, sound, ink, glow }) {
  const light = extra => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, ...extra });
  const shardShape = new THREE.BufferGeometry();
  shardShape.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.4, 0, 0.5, -0.2, 0, -0.1, 0.6, 0], 3));
  const shards = new THREE.InstancedMesh(shardShape, light({ opacity: 0.85 }), SHARDS);
  shards.setColorAt(0, new THREE.Color()); shards.frustumCulled = false; shards.count = 0;
  const curtain = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40, 1, true), light({ map: beamPicture() }));
  const hoop = () => { const r = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 56), light({})); r.rotation.x = -Math.PI / 2; return r; };
  const wave = hoop(), hoops = [hoop(), hoop(), hoop()], solid = [shards, curtain, wave, ...hoops];
  for (const s of solid) { s.visible = false; s.renderOrder = 3; scene.add(s); }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s3 = new THREE.Vector3(), col = new THREE.Color(), dim = new THREE.Color();
  let show = null, bits = [], motes = [];

  // box: the barrier's {x0, x1, z} in the street.
  function start(what, box) {
    const look = LOOKS[what.look];
    show = { ...what, ...look, t: 0, wide: box.x1 - box.x0 };
    bits = what.look === 'same' ? [] : Array.from({ length: SHARDS }, () => {
      const x = roll(box.x0, box.x1), y = roll(0.1, 1.9), side = (x - (box.x0 + box.x1) / 2) / (box.x1 - box.x0);
      return { x, y, z: box.z, vx: side * 9 + roll(-2, 2), vy: roll(1.5, 8.5), vz: roll(-9, 5), a: roll(0, 6), b: roll(0, 6), va: roll(-9, 9), vb: roll(-9, 9), size: roll(0.16, 0.6), white: Math.random() < 0.25 };
    });
    // Lights stream in from up the street and into the squad (a loss: out of it and away).
    motes = what.look === 'same' ? [] : Array.from({ length: MOTES }, () => ({ x: roll(-6, 6), y: roll(0.6, 5.5), z: roll(-20, -9), wait: roll(0, 0.75), to: roll(-1, 1), size: roll(0.35, 0.9) }));
    if (look.sound) sound.clip(look.sound, 0.75);
  }

  function drawShards(t) {
    shards.visible = t < SHARD_LIFE; shards.count = shards.visible ? bits.length : 0;
    if (!shards.visible) return;
    const fade = 1 - (t / SHARD_LIFE) ** 2;
    bits.forEach((b, i) => {
      const y = b.y + b.vy * t - 8.5 * t * t;
      m.compose(p.set(b.x + b.vx * t, Math.max(0.05, y), b.z + b.vz * t), q.setFromEuler(e.set(b.a + b.va * t, b.b + b.vb * t, 0)), s3.setScalar(b.size * fade));
      shards.setMatrixAt(i, m); shards.setColorAt(i, b.white ? dim.setScalar(1.3 * fade) : dim.copy(col).multiplyScalar(1.5 * fade));
    });
    shards.instanceMatrix.needsUpdate = shards.instanceColor.needsUpdate = true;
  }

  function drawLight(t, x, half, zoom) {
    const near = 1 - 0.75 * zoom, up = out(t / 0.5), gone = 1 - clamp((t - 0.7) / 1.1), good = show.look !== 'less';
    curtain.visible = gone > 0 && zoom < 0.7; curtain.position.set(x, 3.6 * up, 1); curtain.scale.set(half + 1.1, 7.2 * up, 2.6);
    curtain.rotation.y = t * 1.1; curtain.material.color.copy(col); curtain.material.opacity = 0.62 * gone * near;
    const w = clamp(t / 0.75); wave.visible = w < 1; wave.position.set(x, 0.1, 0.4); wave.scale.setScalar(1 + 15 * out(w)); wave.material.color.copy(col); wave.material.opacity = 0.9 * (1 - w);
    hoops.forEach((h, i) => {
      const f = clamp((t - 0.12 - i * 0.2) / 0.9); h.visible = f > 0 && f < 1;
      h.position.set(x, good ? 0.2 + f * 5.2 : 4.6 * (1 - f), 1); h.scale.set((half + 1.5) * (1 - f * 0.25), 3 * (1 - f * 0.25), 1);
      h.material.color.copy(col); h.material.opacity = 0.85 * Math.sin(f * Math.PI) * near;
    });
    const flash = clamp(1 - t / 0.3) * near;
    if (flash > 0) { glow.add(x, 1.4, -0.6, 13, col.r, col.g, col.b, 0.75 * flash); glow.add(x, 1.2, -0.6, 5, 1, 1, 1, 0.8 * flash); }
    for (const a of motes) {
      const f = (t - a.wait) / 0.7; if (f <= 0 || f >= 1) continue;
      const g = good ? f * f : 1 - f * f, tx = x + a.to * half;
      glow.add(a.x + x + (tx - a.x - x) * g, a.y + (1.2 - a.y) * g, a.z * (1 - g) - 0.5, a.size, col.r, col.g, col.b, 0.9 * Math.sin(f * Math.PI));
      glow.add(a.x + x + (tx - a.x - x) * g, a.y + (1.2 - a.y) * g, a.z * (1 - g) - 0.5, a.size * 0.35, 1, 1, 1, Math.sin(f * Math.PI));
    }
  }

  function words(w, h) {
    const { t, big, small, from, to, icon } = show, g = ink.g, k = h / 900, narrow = w / h < 0.8;
    const punch = t < 0.22 ? 2.6 - 1.6 * out(t / 0.22) : 1 + 0.1 * Math.sin(clamp((t - 0.22) / 0.2) * Math.PI), away = clamp((t - LIFE + 0.45) / 0.45);
    g.save();
    g.globalAlpha = Math.min(clamp(t / 0.08), 1 - away);
    g.translate(w / 2, h * (icon != null ? 0.5 : narrow ? 0.4 : 0.37) - away * 60 * k);
    g.textBaseline = 'alphabetic';
    if (icon != null && IMGS.weaponIcons && IMGS.weaponIcons.ok) {
      const cs = IMGS.weaponIcons.height, s = 190 * k * punch;
      g.drawImage(IMGS.weaponIcons.img || IMGS.weaponIcons, icon * cs, 0, cs, cs, -s / 2, -s - 78 * k, s, s);
    }
    const room = w * 0.9 / k, size = Math.min(icon != null ? 92 : 150, room / (big.length * 0.66));
    ink.write(big, { x: 0, y: 0, k: k * punch }, size, show.words, show.edge);
    if (small) ink.write(small, { x: 0, y: 56 * k, k }, Math.min(44, room / (small.length * 0.66)), '#ffffff', show.edge);
    if (from !== to) {
      const f = clamp((t - 0.3) / 0.8), n = Math.round(from + (to - from) * f);
      g.textAlign = 'right'; ink.write(String(from), { x: -34 * k, y: 116 * k, k }, 40, '#b9c6cf', show.edge);
      g.textAlign = 'center'; ink.write('›', { x: 0, y: 114 * k, k }, 46, show.words, show.edge);
      g.textAlign = 'left'; ink.write(String(n), { x: 34 * k, y: 116 * k, k: k * (1 + 0.35 * Math.sin(f * Math.PI)) }, 48, '#ffffff', show.edge);
    }
    g.restore();
  }

  function rim(w, h) {                                                // the edge of the screen lights up in the same colour
    const a = 0.6 * (1 - clamp(show.t / 0.8)); if (a <= 0) return;
    const g = ink.g, r = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.42, w / 2, h / 2, Math.hypot(w, h) * 0.54);
    r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, show.light);
    g.save(); g.globalAlpha = a; g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore();
  }

  return {
    start,
    stop() { show = null; for (const s of solid) s.visible = false; },
    get busy() { return !!show; },
    // The number over the squad: it counts up with the show and swells.
    count: now => (show && show.from !== show.to && show.to === now ? { n: Math.round(show.from + (show.to - show.from) * clamp((show.t - 0.3) / 0.8)), swell: 1 + 0.5 * Math.sin(clamp(show.t / 1.1) * Math.PI) } : { n: now, swell: 1 }),
    // Soldier number i of the ones standing there: how high it still is and how brightly it lands. seen: how many stood there before.
    arrive(i, seen) {
      if (!show || show.to <= show.from || i < seen) return null;
      const f = (show.t - 0.18 - (i - seen) * DROP.gap) / DROP.fall;
      return f >= 1.6 ? null : { up: f >= 1 ? 0 : (1 - clamp(f) ** 2) * DROP.high, hidden: f <= 0, lit: f >= 1 ? 1 - (f - 1) / 0.6 : 0.5 };
    },
    from: () => (show ? show.from : 0),
    draw(dt, x, half, zoom, vr) {
      if (!show) return;
      show.t += dt;
      if (show.t >= LIFE) { this.stop(); return; }
      col.set(show.light);
      drawShards(show.t);
      if (show.look !== 'same') drawLight(show.t, x, half, zoom);
      if (!vr && show.look !== 'same') ink.panel(rim);
      ink.panel(words);
    },
  };
}
