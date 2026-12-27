// The swarm's sounds, from the licensed library (cut by tools/cut_swarm_sounds.py). Each one comes from where it happens: left or right
// of the squad, quieter up the street. A roar under it all follows how many are coming.
/* global AUDIO, G */
const SETS = { gun: 5, hit: 6, fall: 3, die: 8, hurt: 3, snarl: 5, scream: 3, shell: 2, blast: 2 };
const LOUD = { gun: 0.4, hit: 0.34, fall: 0.3, die: 0.42, hurt: 0.3, snarl: 0.5, scream: 0.5, shell: 0.12, blast: 0.85, roar: 0.55 };
const GAP = { gun: 0.02, hit: 0.045, fall: 0.07, die: 0.085, hurt: 0.16, snarl: 0.3, scream: 2.6, shell: 0.09, blast: 0.09 };   // seconds between two of a kind
const SHOW_CLIPS = ['firework-launch', 'firework-burst', 'firework-willow'];   // for a cleared level, from Skull Crush
const GATE_CLIPS = ['gate_more', 'gate_weapon', 'gate_less'];            // running through a barrier (tools/cut_gate_sounds.py)
const VOICES = 26;
const DEAD_CUES = /Die$|^xenohit$|^xenopterahit$|^subterrahit$|^eldritchdie$/;

export function makeSound() {
  let ctx = null, out = null, roar = null, playing = 0, now = 0, muted = false, quiet = false;
  const clips = {}, last = {}, heard = []; let later = [];
  const on = () => !muted && AUDIO.isSfx();

  async function wake() {                                              // browsers only allow sound after the player's first touch
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    out = ctx.createGain();
    const press = ctx.createDynamicsCompressor(); press.threshold.value = -16; press.ratio.value = 6;
    out.connect(press).connect(ctx.destination);
    const names = ['roar', ...SHOW_CLIPS, ...GATE_CLIPS, ...Object.entries(SETS).flatMap(([k, n]) => Array.from({ length: n }, (_, i) => k + (i + 1)))];
    await Promise.all(names.map(async n => {
      try {
        const r = await fetch(`assets/${SHOW_CLIPS.includes(n) ? 'SFX' : 'city/snd'}/${n}.mp3`); if (!r.ok) throw new Error(String(r.status));
        clips[n] = await ctx.decodeAudioData(await r.arrayBuffer());
      } catch (e) { console.warn('sound', n, e.message); }
    }));
    if (!clips.roar) return;
    roar = { src: ctx.createBufferSource(), gain: ctx.createGain() };
    roar.src.buffer = clips.roar; roar.src.loop = true; roar.gain.gain.value = 0;
    roar.src.connect(roar.gain).connect(out); roar.src.start();
  }

  // Play one of a kind at x metres to the side and z metres up the street (z is negative there).
  function play(kind, x = 0, z = 0, loud = 1) {
    if (now - (last[kind] ?? -9) < GAP[kind]) return;
    last[kind] = now;
    const name = kind + (1 + Math.floor(Math.random() * SETS[kind])), rate = 0.86 + Math.random() * 0.3;
    const vol = LOUD[kind] * loud * (0.75 + Math.random() * 0.4) / (1 + Math.max(0, -z) * 0.045), pan = Math.max(-0.8, Math.min(0.8, x / 9));
    if (api.keep) heard.push([+now.toFixed(3), name, +vol.toFixed(3), +pan.toFixed(2), +rate.toFixed(2)]);
    if (!ctx || !on() || !clips[name] || playing >= VOICES) return;
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = clips[name]; s.playbackRate.value = rate; g.gain.value = vol;
    s.connect(g);
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(out); } else g.connect(out);
    playing++; s.onended = () => { playing--; }; s.start();
  }

  // One clip as it is, for the fireworks: they are heard on the results screen, where nothing else plays.
  function clip(name, vol, pan = 0) {
    if (api.keep) heard.push([+now.toFixed(3), name, vol, +pan.toFixed(2), 1]);
    if (!ctx || !on() || !clips[name]) return;
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = clips[name]; g.gain.value = vol; s.connect(g);
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-0.8, Math.min(0.8, pan)); g.connect(p).connect(out); } else g.connect(out);
    s.start();
  }

  const oldSample = AUDIO.sample;
  AUDIO.sample = (name, opt) => {
    if (quiet && DEAD_CUES.test(name)) return;                         // a runner's death has its own voice
    if (name === 'explosion' || name === 'explosion2' || name === 'grenade') { play('blast', 0, -14); return; }
    if (name === 'gun') {                                              // the rifle: a bigger squad is heard as more rifles, never quite together
      const rifles = Math.min(4, 1 + Math.floor(G.squad / 9));
      for (let i = 0; i < rifles; i++) later.push([i ? i * 0.045 + Math.random() * 0.03 : 0, (Math.random() - 0.5) * 8, 1 / Math.sqrt(rifles)]);
      return;
    }
    if (api.keep) heard.push([+now.toFixed(3), name, (opt && opt.vol) ?? 0.3, 0, (opt && opt.rate) ?? 1]);
    oldSample(name, opt);
    if (name === 'mg' || name === 'pulse') play('shell', 1.5, 0);
  };
  addEventListener('psdk:adstart', () => { muted = true; });
  addEventListener('psdk:adend', () => { muted = false; });
  for (const e of ['pointerdown', 'keydown', 'touchend']) addEventListener(e, wake, { passive: true });

  const api = {
    play, clip, wake, heard, keep: false,
    hush(fn) { quiet = true; try { return fn(); } finally { quiet = false; } },
    // Every frame, also while paused: how many are coming and how near the first of them is.
    tick(dt, count, nearest) {
      now += dt;
      later = later.filter(s => { if ((s[0] -= dt) > 0) return true; play('gun', s[1], 0, s[2]); if (Math.random() < 0.3) play('shell', s[1], 0); return false; });
      const live = on() && !G.paused && !document.hidden && (G.state === 'play' || G.state === 'boss');
      const v = Math.min(1, Math.sqrt(count / 260)) * (0.55 + 0.45 * Math.max(0, Math.min(1, 1 + nearest / 30))) * LOUD.roar;
      if (api.keep) heard.push([+now.toFixed(3), 'roar', +v.toFixed(3), 0, 1]);
      if (roar) roar.gain.gain.setTargetAtTime(live ? v : 0, ctx.currentTime, live ? 0.4 : 0.08);
    },
    info: () => ({ clips: Object.keys(clips).length, playing, state: ctx && ctx.state, roar: roar && +roar.gain.gain.value.toFixed(3) }),
  };
  return api;
}
