// HiVE WAR's city: draws the running game as a real 3D street. The rules live in index.html and are not touched here;
// this file only reads the game's state each frame (squad, enemies, gates, shots, boss) and draws it.
// On with index.html?city. Built into city3d.js by city/build.mjs.
import * as THREE from 'three';
import { Crowd, still } from './models.js';
import { Street } from './street.js';
import { ROAD } from './size.js';
import { levelOf } from './levels.js';
import { HEROES } from './heroes.js';
import { surface, skyLight } from './real.js';
import { hoseMaterial } from './biomech.js';
import { makeSwarm } from './swarm.js';
import { makeSound } from './sound.js';
import { Fireworks } from './fireworks.js';
import { makeInk } from './ink.js';
import { makeView, EYE, LEAD_HIDDEN } from './view.js';
import { makeBonus, verdict } from './bonus.js';
import { makeArms } from './arms.js';
import { Streaks } from './streaks.js';
import { makeScreens } from './screens.js';
import { mod, readMod, setMod, modHooks, bodyOf, lightOf, floats } from './mod.js';
import { makeCars } from './cars.js';
import { makeTanks } from './tanks.js';

/* global HORDE_CROWD:writable, SHOW, G, CFG, EDIT, ENT, IMGS, WEAPONS, enemies, bullets, gates, pickups, dmgnums, strikes, arcs, rollers, BOSS_KINDS, BOSS_ATTACKS */
const M = 0.06;                          // metres of street per pixel of the game's screen height
const LANE = 6.4;                        // where the game's lane edge falls, metres from the middle of the road
const SCROLL = 62, RUSH = 1.5;           // the street rolls slower than the old corridor, the enemies run faster
const ENEMY = [['rotter', 'shambler'], ['slime'], ['cyber_mutant'], ['node_spawn'], ['crawler'], ['psychoid'], ['shambler'], ['runner'], ['crawler'],
  ['brute'], ['armored_dead'], ['necro_node'], ['mutant_enforcer'], ['zombie_colossus'], ['slime'], ['node_spawn'], ['rotter']];
const CROWDS = { rotter: 420, shambler: 420, runner: 520, crawler: 260, slime: 60, cyber_mutant: 80, node_spawn: 60, psychoid: 30, brute: 60,
  armored_dead: 80, necro_node: 12, mutant_enforcer: 40, zombie_colossus: 12, praetorian: 2 };
const FLOATS = { node_spawn: 0.9, psychoid: 0.8 };
const PROPS = ['rubble', 'boxes', 'drum', 'barrier', 'barrel', 'icecream', 'street_lamp', 'hydrant', 'trashbag', 'trashcan', 'sofa', 'television', 'wreck_sedan', 'wreck_van', 'car_sedan', 'car_pickup', 'car_truck', 'car_bus', 'tank', 'bio_climber', 'bio_mound', ...Object.keys(HEROES)];
const FRONTS = ['brick', 'office', 'stone', 'plaster', 'factory'];      // walls with windows that light up
// Every painted surface, and the plain colour that stands in when its picture is missing.
const PAINTINGS = { brick: '#9a5a44', office: '#8d949c', stone: '#b0a08a', plaster: '#a9ab9a', factory: '#7a5f50', shops: '#6f675d', asphalt: '#55585a', paving: '#8a857c', roof: '#6b6860',
  concrete: '#8f918c', steel: '#565e63', resin: '#3f463c', shell: '#335250', brood: '#6e4e5c', queen: '#2e5054', bio_skin: '#2a2f36', bone: '#c9c4b8' };
const BUMPY = ['brick', 'office', 'stone', 'plaster', 'shops', 'roof', 'asphalt', 'paving', 'bio_skin', 'bone', 'resin', 'shell', 'brood', 'queen', 'concrete', 'steel', 'factory'];   // these also have a bump and a shine picture
const RAIN = { asphalt: 0.5, paving: 0.35, steel: 0.25, resin: 0.3, queen: 0.4 };                         // how much water lies on them
const tint2 = new THREE.Color();
const ICHOR = new THREE.Color('#26280f');  // the bits a creature bursts into carry its old cartoon colours; here they are mostly dark blood
const FLAME = new THREE.Color('#ffa04a'), TRACER = new THREE.Color('#ffc27a');
const ORB = [[0.15, 0.6, 1], [1, 0.72, 0.15]];                        // life matter is blue, credits are gold
const TALL = 0.088;                      // metres of height per pixel of an enemy's radius
// Quality steps, best first. Phones start on the second; any device that cannot hold the pace steps down by itself.
const QUALITY = [{ sharp: 1.5, shadow: 2048, bodies: 260, swarm: 10, runners: 700 }, { sharp: 1.15, shadow: 1024, bodies: 110, swarm: 7, runners: 380 }, { sharp: 0.9, shadow: 1024, bodies: 60, swarm: 5, runners: 240 }, { sharp: 0.75, shadow: 0, bodies: 30, swarm: 3, runners: 150 }];
const TOO_SLOW = 1 / 42, WATCH_SECONDS = 2.5;
const VR_SHARP = [1, 0.86, 0.72, 0.6];     // in a headset the page is already as large as the picture it is given
const NECK = 1.74;                       // first person: the lead soldier is drawn up to here, the camera is his head
const MARK = { across: 128, up: 64, sure: [1, 0, 1, 1], bits: 6 };       // must match quest/cpp/vr_page.cpp

// While the street shows, the game's own display moves out of the crowd's way: numbers top left, buttons top right.
const STYLE = `
body.between #hud,body.between #forgeBtn,body.between #spawnBtn{display:none!important}body.city,body.between{min-height:100vh}
body.city #hud{left:0!important;top:0!important;width:100vw!important;transform:none!important}
body.vr #hud,body.vr #game,body.vr #questPointer,body.vr #forgeBtn,body.vr #spawnBtn{visibility:hidden!important}
body.city #hud,body.city #hud .ctrls{pointer-events:none!important}body.city #hud button{pointer-events:auto!important}
body.city #hud .lvl{color:#fff!important;font-size:15px!important;text-shadow:0 2px 3px #000!important;opacity:.85}
body.city #hud .wpnName{font-size:15px!important;color:#fff!important;text-shadow:0 2px 3px #000!important}
@media (min-aspect-ratio:1/1){
 body.city #hud .row1,body.city #hud .row2{display:flex!important;justify-content:flex-start!important;gap:16px;width:auto!important;margin:0!important;padding:10px 0 0 18px!important}
 body.city #hud .cash,body.city #hud .lvl,body.city #hud .squad{margin:0!important;position:static!important;flex:none!important;transform:none!important}
 body.city #hud .cash{order:2}body.city #hud .lvl{order:3}
 body.city #hud .ctrls{position:fixed!important;left:auto!important;right:14px!important;top:12px!important}
}`;

const $ = (name) => document.querySelector(name);
const load = {
  buffer: url => fetch(url).then(r => { if (!r.ok) throw new Error(`${url}: ${r.status}`); return r.arrayBuffer(); }),
  data: url => new THREE.TextureLoader().loadAsync(url),                // a bump or shine picture: numbers, not colours
  texture: url => new THREE.TextureLoader().loadAsync(url).then(t => { t.colorSpace = THREE.SRGBColorSpace; return t; }),
};

const muzzles = [], ink = makeInk(), view = makeView(), { camera } = view, { write, bar } = ink;
let quality = /Android|iPhone|iPad|Mobi/i.test(navigator.userAgent) ? 1 : 0, watched = 0, frames = 0;
let ready = false, drawn = false, renderer, scene, street, sun, sky, crowds = {}, squad, leader, glow, puffsDark, panels, tanks, cars, arms, lines, bonus, hazard, rings;
let inVr = false, leadX = 0, leadZ = 0, half = 1, passing = null;
let props, materials, look = null, place = 0, smoke = [], taken = [], sparks = [], lastT = 0, camX = 0, squadX = 0, lastX = 0;
const white = new THREE.Color(1, 1, 1), hot = new THREE.Color(3, 2.6, 2.2), tint = new THREE.Color(), v = new THREE.Vector3(), m4 = new THREE.Matrix4();

// ---- the game's screen -> the street ----
const laneX = (x, y) => (x - CFG.W / 2) / roadHalfWidthAtY(y) * LANE;
const laneZ = y => (y - playerY()) * M;                              // the squad's front row stands at z = 0

// Where the nine windows are in each wall picture (shares of its width and height): column and row middles, width, height.
const WINDOWS = {
  brick: [[0.178, 0.497, 0.822], [0.145, 0.475, 0.805], 0.1, 0.16], office: [[0.18, 0.5, 0.825], [0.155, 0.475, 0.815], 0.19, 0.18],
  factory: [[0.229, 0.505, 0.772], [0.16, 0.49, 0.83], 0.15, 0.29],
  stone: [[0.17, 0.5, 0.825], [0.17, 0.495, 0.82], 0.12, 0.19], plaster: [[0.2, 0.5, 0.79], [0.15, 0.475, 0.8], 0.11, 0.17],
};
const LIT = [1, 5, 6];                                              // which of the nine have somebody's light on

function windowGlow(name, img) {                                    // the lit rooms, keeping the window's own bars and panes
  const n = 512, c = document.createElement('canvas'), g = c.getContext('2d'), [cols, rows, w, h] = WINDOWS[name];
  c.width = c.height = n;
  g.fillStyle = '#000'; g.fillRect(0, 0, n, n);
  for (const i of LIT) {
    const x = (cols[i % 3] - w / 2) * n, y = (rows[Math.floor(i / 3)] - h / 2) * n;
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#eeb378'; g.fillRect(x, y, w * n, h * n);
    g.globalCompositeOperation = 'overlay'; g.drawImage(img, x / n * img.width, y / n * img.height, w * img.width, h * img.height, x, y, w * n, h * n);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function softDot() {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 64;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function wornPaint() {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 128;
  g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 260; i++) { g.globalAlpha = 0.25 + Math.random() * 0.5; g.fillRect(Math.random() * 128, Math.random() * 128, 1 + Math.random() * 7, 1 + Math.random() * 4); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// A pool of camera-facing soft dots (muzzle flash, fire, smoke), drawn in one call.
class Dots {
  constructor(max, map, blending) {
    this.max = max; this.n = 0;
    const g = new THREE.BufferGeometry();
    this.p = new Float32Array(max * 3); this.c = new Float32Array(max * 4); this.s = new Float32Array(max);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('tint', new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('size', new THREE.BufferAttribute(this.s, 1).setUsage(THREE.DynamicDrawUsage));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { map: { value: map }, px: { value: 1 } }, transparent: true, depthWrite: false, blending,
      vertexShader: 'attribute vec4 tint; attribute float size; uniform float px; varying vec4 c; void main(){ c = tint; vec4 e = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * e; vec4 n = projectionMatrix * vec4(e.xy, min(-.2, e.z + size * .75), 1.); gl_Position.z = n.z / n.w * gl_Position.w; gl_PointSize = size * px / -e.z; }',
      fragmentShader: 'uniform sampler2D map; varying vec4 c; void main(){ gl_FragColor = c * texture2D(map, gl_PointCoord).a; }',
    }));
    this.points.frustumCulled = false;
  }
  add(x, y, z, size, r, g, b, a) {
    if (this.n >= this.max) return;
    const i = this.n++;
    this.p.set([x, y, z], i * 3); this.c.set([r * a, g * a, b * a, a], i * 4); this.s[i] = size;
  }
  end() {
    const g = this.points.geometry; g.setDrawRange(0, this.n); this.n = 0;
    for (const k of ['position', 'tint', 'size']) g.attributes[k].needsUpdate = true;
  }
}

// A gate is two posts and a glowing sheet between them. Six are plenty: the game keeps a few at a time.
function makePanels() {
  return Array.from({ length: 10 }, () => {
    const g = new THREE.Group(), steel = new THREE.MeshLambertMaterial({ color: '#59636b' });
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }));
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1, 0.16, 0.2), new THREE.MeshBasicMaterial());
    const posts = [0, 1].map(() => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.36, 2.0, 0.42), steel); p.castShadow = true; return p; });
    g.add(sheet, bar, ...posts);
    g.userData = { sheet, bar, posts };
    g.visible = false;
    scene.add(g);
    return g;
  });
}

const sound = makeSound();
const swarm = makeSwarm({ laneX, laneZ, M, LANE, shapeOf, muzzles, limits: () => QUALITY[quality], sound, burst: (x, z) => { sparks.push({ x, z, t: 0 }); }, openings: () => (look && look.cross && street ? street.crossings() : []) });

async function start() {
  await readMod();
  const base = 'assets/city/';
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.domElement.id = 'city';
  renderer.localClippingEnabled = true;
  const css = document.createElement('style'); css.textContent = STYLE; document.head.appendChild(css);
  for (const [el, z] of [[renderer.domElement, 0], [ink.canvas, 1]]) {
    el.style.cssText = `position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:${z};display:none;pointer-events:none`;
    document.body.appendChild(el);
  }
  scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#fff', 30, 100);
  sky = new THREE.HemisphereLight('#fff', '#888', 1.4);
  sun = new THREE.DirectionalLight('#fff', 3);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 40, bottom: -34, near: 1, far: 120 });
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.05;
  scene.add(sky, sun, sun.target);

  const orNone = (name, wait) => wait.catch(e => { console.warn(`city: ${name} is missing, a plain shape stands in`, e); return null; });
  const [paints, models] = await Promise.all([
    Promise.all(Object.keys(PAINTINGS).map(async n => { const more = tail => BUMPY.includes(n) ? orNone(n + tail, load.data(`${base}${n}${tail}.jpg`)) : null; return [n, ...await Promise.all([orNone(n, load.texture(`${base}${n}.jpg`)), more('_n'), more('_r')])]; })),
    Promise.all(PROPS.map(async n => [n, await orNone(n, bodyOf(n, load, base))])),
  ]);
  materials = {
    flat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 }), glow: new THREE.MeshBasicMaterial({ vertexColors: true }), lamp: new THREE.MeshBasicMaterial({ color: '#ffd9a0' }),
    hose: hoseMaterial('#a8b0bb'), oil: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.22, metalness: 0.4 }),
    paint: new THREE.MeshLambertMaterial({ vertexColors: true, map: wornPaint(), transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  };
  for (const [n, map, bump, shine] of paints) {
    const m = materials[n] = surface({ map, bump, shine, plain: PAINTINGS[n], rain: RAIN[n] });
    if (!map) continue;
    if (FRONTS.includes(n)) { m.emissive.set('#ffffff'); m.emissiveMap = windowGlow(n, map.image); }
  }
  const heaven = await orNone('sky', load.texture(`${base}sky.jpg`));
  if (heaven) scene.environment = skyLight(renderer, heaven);
  props = Object.fromEntries(models.filter(([, got]) => got).map(([n, got]) => [n, still(...got)]));
  for (const [n, { tint, wet }] of Object.entries(HEROES)) if (props[n]) { if (tint) props[n].material.color.set(tint); if (wet) props[n].material.roughness = wet; }
  await Promise.all(Object.entries(CROWDS).map(async ([n, max]) => {
    const [b, t] = await bodyOf(n, load, base);
    t.flipY = false; t.needsUpdate = true;
    crowds[n] = new Crowd(b, t, max, 0.12);
  }));
  const [body, skin] = await bodyOf('soldier', load, base);
  skin.flipY = false; skin.needsUpdate = true;
  squad = new Crowd(body, skin, 60, 0.1); leader = new Crowd(body, skin, 1, 0.1);
  leader.mesh.material.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, -1, 0), NECK)]; leader.mesh.material.side = THREE.DoubleSide;
  for (const c of [...Object.values(crowds), squad, leader]) scene.add(c.mesh);

  const dot = softDot();
  glow = new Dots(900, dot, THREE.CustomBlending);
  glow.points.material.blendSrc = THREE.OneFactor; glow.points.material.blendDst = THREE.OneFactor;
  puffsDark = new Dots(620, dot, THREE.CustomBlending);
  puffsDark.points.material.blendSrc = THREE.OneFactor; puffsDark.points.material.blendDst = THREE.OneMinusSrcAlphaFactor;
  puffsDark.points.renderOrder = 1; glow.points.renderOrder = 2;
  scene.add(puffsDark.points, glow.points);
  lines = new Streaks(1600); scene.add(lines.mesh);
  const puff = s => { if (!G.paused && G.state !== 'perk') smoke.push(s); };       // a frozen picture must not fill with smoke
  arms = makeArms({ lines, glow, smoke: puff, sound, laneX, laneZ, M, muzzles, LANE });
  panels = makePanels();
  props.tank?.material.color.set('#93aed8');                                     // the squad's dark blue
  tanks = makeTanks({ scene, model: props.tank, glow, smoke: puff });
  cars = makeCars({ scene, props, glow, smoke: puff, sound, laneX, laneZ, M, LANE, bar, ink });
  bonus = makeBonus({ scene, sound, ink, glow });
  const flatRing = () => { const r = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.4, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.visible = false; scene.add(r); return r; };
  rings = [flatRing(), flatRing()];
  hazard = Array.from({ length: 6 }, () => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.6, 14), new THREE.MeshLambertMaterial({ color: '#a34b2a' })); b.rotation.z = Math.PI / 2; b.visible = false; b.castShadow = true; scene.add(b); return b; });
  addEventListener('resize', fitCity);
  setQuality(quality);
  Object.assign($('#game').style, { background: 'transparent', position: 'relative', zIndex: 2 });
  ready = true;
}

function fitCity() {
  const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1, ratio = inVr ? dpr * VR_SHARP[quality] : Math.min(dpr, QUALITY[quality].sharp);
  renderer.setPixelRatio(ratio);
  renderer.setSize(w, h, false);
  renderer.setViewport(0, 0, w, h);
  const inkRatio = inVr ? dpr : 1; ink.size(Math.round(w * inkRatio), Math.round(h * inkRatio));
  camera.aspect = view.high.aspect = w / h;
  // A tall phone screen steps back until the whole road fits across it.
  camera.userData.back = inVr ? 1 : Math.max(1, 1.02 / camera.aspect);
  view.high.updateProjectionMatrix();
  camera.updateProjectionMatrix();
}

function setQuality(step) {
  quality = step;
  const { shadow } = QUALITY[step];
  sun.castShadow = shadow > 0;
  HORDE_CROWD = QUALITY[step].swarm;
  WEAPONS[11].jumps = 4 + 2 * HORDE_CROWD;                            // lightning runs through a crowd, not through four
  if (shadow) { sun.shadow.mapSize.set(shadow, shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  watched = frames = 0;
  fitCity();
}

function keepPace(seconds) {
  if (window.CITY3D.steady) return;                                  // filming: the picture is saved far slower than it is played                                       // a pause or a hidden page is not slowness
  if (seconds <= 0 || seconds > 1 || document.hidden) return;
  watched += seconds; frames++;
  if (watched < WATCH_SECONDS) return;
  if (watched / frames > TOO_SLOW && quality < QUALITY.length - 1) setQuality(quality + 1);
  else watched = frames = 0;
}

function setPlace(level) {                                            // each level has its own place, light and haze
  if (level === place) return;
  place = level; look = lightOf(levelOf(level), level);
  if (street) street.clear();
  street = new Street(scene, look, n => materials[n], props);
  const k = look.light;
  scene.background = new THREE.Color(k.sky);
  scene.fog.color.set(k.fog);
  sky.color.set(k.amb); sky.groundColor.set(k.ground); sky.intensity = k.ambK;
  scene.environmentIntensity = k.air ?? 0.35;
  sun.color.set(k.sun); sun.intensity = k.sunK;
  sun.position.set(...k.from).add(v.set(0, 0, -14)); sun.target.position.set(0, 0, -14);
  for (const n of FRONTS) materials[n].emissiveIntensity = k.windows;
  materials.lamp.color.set(k.lamps ? '#ffd08a' : '#d8d4c4');
}

// Which model an enemy wears, how tall it stands and which way it faces: the same alive and fallen.
function shapeOf(e) {
  const set = ENEMY[e.kind] || ENEMY[0], name = e.horde ? swarm.lookOf(e) : set[e._pi % set.length];
  const h = e.r * TALL * (!e.horde ? 1.2 : name === 'runner' ? 0.76 : 1.12) * (0.9 + (e._look % 9) * 0.028);
  const yaw = Math.max(-0.7, Math.min(0.7, (squadX - laneX(e.x, e.y)) * 0.06)) + (e._look % 7 - 3) * 0.05;
  return { name, h, yaw };
}

function drawEnemies(dt) {
  for (const c of Object.values(crowds)) c.begin();
  enemies.each(e => {
    if (e.mode === 1) return;
    const { name, h, yaw } = shapeOf(e), z = laneZ(e.y), x = laneX(e.x, e.y);
    const hurt = e.hp < (e._was ?? e.hp); e._was = e.hp;
    if (hurt) e._lit = 0.07; else if (e._lit > 0) e._lit -= dt;
    const shade = 1.15 + (e._look % 11) * 0.05;
    const c = e._lit > 0 ? hot : e.buffed ? tint.set('#e3b6ff') : e.acidT > 0 ? tint.set('#b7ff9a') : tint.setRGB(shade, shade, shade * 0.96);
    if (e.burnT > 0 && z > -40) { const f = (G.t * 1.7 + e._look * 0.13) % 1; glow.add(x + Math.sin(e._look + G.t * 5) * 0.2, 0.5 + f * h * 0.8, z, 1.1 * (1 - f * 0.5), 1, 0.45, 0.08, 0.7 * (1 - f)); }
    if (e.horde) {
      const way = swarm.entry(e, x, z), run = crowds[name].clips.walk[2] / swarm.stride(name), hit = e._stag > 0 ? e._stag * 2.6 : 0;
      crowds[name].add(way ? way.x : x, (way ? way.y : 0) + e._up + 0.02, z, h, yaw + (way ? way.yaw : 0) + hit * (e._look % 2 ? 1 : -1), z > -10 ? 'attack' : 'walk', (e.t + e._look) * run, c, true, way && way.pitch ? way.pitch : 0.2 - hit);
      return;
    }
    const side = swarm.entry(e, x, z);
    crowds[name].add(side ? side.x : x, (side ? side.y : 0) + (floats(name) ?? FLOATS[name] ?? 0) + 0.02, z, h, yaw + (side ? side.yaw : 0), e.mode === 2 || z > -1.6 ? 'attack' : 'walk', e.t + e._pi * 0.37, c);
    if (e.hp < e.maxhp) { const left = e.hp / e.maxhp; ink.street(at => bar(at(x, h + 0.5, z), 34 + h * 6, left, '#ff4b38')); }
  });
  const B = G.boss;
  if (B && !B.goneAt) {
    const s = 300 * ENT(BOSS_KINDS[B.kind].id).scale, z = Math.min(-7, laneZ(B.y + s * 0.45)), x = laneX(B.x, B.y + s * 0.45);
    const body = B.queen ? 'necro_node' : B.kind === 'praetorian' ? 'praetorian' : 'zombie_colossus', h = 7.4 * s / 300;
    const clip = B.dead ? 'die' : B.attack ? 'attack' : 'walk';
    crowds[body].add(x, 0, z, h, 0, clip, B.dead ? 1.6 - Math.max(0, G.bossKillT || 0) : B.attack ? B.attackClock : B.t, white, !B.dead && !B.attack);
    drawBossThreat(B, x, z, h);
  } else rings.forEach(r => { r.visible = false; });
  swarm.fallen((b, sink) => {
    if (b.wait > 0) crowds[b.name].add(b.x, b.y + 0.02, b.z, b.h, b.yaw, b.leap ? 'attack' : 'walk', b.phase + (b.leap ? 0.8 - b.wait : -b.wait), white, true, 0.25);
    else crowds[b.name].add(b.x, b.y + 0.02 - sink, b.z, b.h, b.yaw, 'die', b.t * b.rate, tint.setScalar(Math.max(0.42, 1 - b.t * 0.3)), false, b.pitch);
  });
  for (const c of Object.values(crowds)) c.end();
}

function drawBossThreat(B, x, z, h) {
  if (!B.dead && B.maxhp > 0) {
    ink.panel((W, H) => {
      const w = Math.min(520, W * 0.6), l = (W - w) / 2, y = W > H ? 40 : 112, { g } = ink;
      g.fillStyle = 'rgba(8,10,14,.78)'; g.fillRect(l - 3, y - 3, w + 6, 20);
      g.fillStyle = '#d5281f'; g.fillRect(l, y, w * Math.max(0, B.hp / B.maxhp), 14);
      write(bossName(B), { x: W / 2, y: y - 9, k: 1 }, 19, '#ffe2dc');
    });
  }
  rings.forEach(r => { r.visible = false; });
  if (B.dead || !B.attack) return;
  const a = BOSS_ATTACKS[B.attack], strike = B.attackClock >= a.tele, row = playerY(), k = Math.min(1, B.attackClock / a.tele);
  const show = (ring, rx, rw, rd) => { ring.visible = true; ring.position.set(rx, 0.06, 0.4); ring.scale.set(rw, rd, 1); ring.material.color.set(strike ? '#fff' : a.col); ring.material.opacity = strike ? 0.75 : 0.18 + 0.4 * k; };
  if (a.half) show(rings[0], laneX(B.attackX, row), a.half / roadHalfWidthAtY(row) * LANE, 1.9);
  else bossCuts(B).forEach((sx, i) => { show(rings[i], laneX(sx, row), 42 / roadHalfWidthAtY(row) * LANE, 2.6);
    if (strike) for (let j = 0; j < 7; j++) glow.add(laneX(sx, row), 0.4 + j * 0.5, 0.4, 1.5, 1, 0.45, 0.4, 0.8); });
}

const NAVY = new THREE.Color(1.9, 2.1, 2.7);                            // the armour is painted dark; lifted so the squad reads on a phone in the mist
function drawSquad3(dt) {
  const n = squadShown(G.squad), y0 = playerY(), wide = roadHalfWidthAtY(y0);
  squadX = laneX(G.px, y0);
  const lean = Math.max(-0.45, Math.min(0.45, (squadX - lastX) / Math.max(dt, 0.001) * 0.035)); lastX = squadX;
  const col = tint.set(SOLDIER_TIER_COLORS[Math.min(G.meta.soldierTier || 1, SOLDIER_TIER_COLORS.length) - 1]).clone().lerp(white, 0.75).multiply(NAVY);
  const stand = G.boss && G.boss.landed, w = WEAPONS[G.weapon], gun = new THREE.Color().setRGB(...arms.color());
  const lead = Math.floor((Math.min(7, n) - 1) / 2), masked = view.zoom > LEAD_HIDDEN, fresh = squadShown(bonus.from()), dim = 1 - 0.6 * view.zoom;
  squad.begin(); leader.begin(); muzzles.length = 0;
  half = Math.min(7, n) * 0.55;
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 7), inRow = i - row * 7, rowN = Math.min(7, n - row * 7), off = inRow - (rowN - 1) / 2;
    const jig = Math.sin(i * 12.9898) * 0.16, x = squadX + off * (n > 10 ? 1.02 : 1.2) + jig, z = row * 1.42 + Math.abs(off) * 0.3 + Math.cos(i * 78.2) * 0.16;
    const drop = bonus.arrive(i, fresh);
    if (drop && drop.hidden) continue;
    if (drop && drop.lit > 0) glow.add(x, 1.1 + drop.up, z, 2.6, 0.25, 0.7, 1, drop.lit * dim);
    if (i === lead) { leadX += (x - squadX - leadX) * Math.min(1, dt * 5); leadZ = z; }
    (masked && i === lead ? leader : squad).add(x, 0.02 + (drop ? drop.up : 0), z, 2.2, Math.PI - lean, 'walk', stand ? 0.02 : G.t + i * 0.13, G.squadFlash > 0 || (drop && drop.lit > 0.6) ? hot : col);
    if (i < 21) muzzles.push([x + 0.14, z]);
    if (Math.sin(G.t * w.rof * 6.283 + i * 2.1) > 0.35) { const f = (0.7 + Math.random() * 0.6) * (i === lead ? dim : 1); glow.add(x + 0.16, 1.53, z - 1.45, 0.62 * f, gun.r, gun.g, gun.b, 0.85); glow.add(x + 0.16, 1.53, z - 1.95, 0.5 * f, gun.r, gun.g, gun.b, 0.8); glow.add(x + 0.14, 1.36, z - 1.2, 0.36 * f, 1, 0.92, 0.7, 1); glow.add(x + 0.14, 0.1, z - 1.6, 4, gun.r * 0.4, gun.g * 0.4, gun.b * 0.4, 0.22 * dim); }
  }
  squad.end(); leader.end();
  if (G.state === 'perk') return;                                    // the cards are up
  const { n: number, swell } = bonus.count(G.squad), x = squadX;
  if (!masked) ink.street(at => write(String(number), at(x, 2.9, 0), 34 * swell, '#ffffff', '#0c3a55'));
  tanks.draw(dt, squadX);
  const drones = 2 * (G.perks['Drone Escort'] || 0);
  for (let i = 0; i < drones; i++) { const a = G.t * 2.6 + i * 6.283 / drones; glow.add(squadX + Math.cos(a) * 3, 3, 0.8 + Math.sin(a) * 2, 1.1, 0.3, 0.95, 1, 1); }
}

function drawShots() {
  const k = 1 - 0.55 * view.zoom, firing = !G.paused && (!!G.boss || enemies.count() > 0);
  arms.draw(view.zoom, firing);
  swarm.shots((s, x, z) => arms.tracer(s.weapon, s.x0, s.z0, x, z, s.f || 0, k));      // the shot meant for this one body
}

function drawGates() {
  panels.forEach(p => { p.visible = false; });
  let i = 0;
  for (const g of gates) {
    if (!g.live || i >= panels.length) continue;
    const y = g.y + g.h, z = laneZ(y);
    if (z < -52) continue;
    const r = gateRect({ lane: g.lane, y }), x0 = laneX(r.x, y), x1 = laneX(r.x + r.w, y), p = panels[i++], { sheet, bar, posts } = p.userData, w = x1 - x0;
    const good = (g.kind === 'add' && g.val >= 0) || (g.kind === 'mul' && g.val >= 1) || g.kind.startsWith('wpn'), col = g.spent ? '#6b7278' : good ? '#1fa8ff' : '#ff3a1c';
    p.visible = true; p.position.set((x0 + x1) / 2, 0, z);
    sheet.scale.set(w, 1.7, 1); sheet.position.y = 0.95; sheet.material.color.set(col); sheet.material.opacity = g.spent ? 0.2 : 0.55;
    bar.scale.set(w, 1, 1); bar.position.y = 1.85; bar.material.color.set(g.spent ? '#8b9298' : good ? '#a8e6ff' : '#ffc0a8');
    posts.forEach((q, k) => q.position.set((k ? 1 : -1) * w / 2, 1, 0));
    const mid = (x0 + x1) / 2, { kind, val, spent, wpnId } = g, gun = kind.startsWith('wpn') && !spent && IMGS.weaponIcons && IMGS.weaponIcons.ok;
    const wi = wpnId != null ? wpnId : Math.min(WEAPON_LAST, G.weapon + 1 + val), bob = 3.1 + Math.sin(G.t * 3) * 0.12;
    if (gun) glow.add(mid, 3.1, z, 4.5, 0.12, 0.5, 0.8, 0.6);
    ink.street(at => {
      const centre = at(mid, 0.95, z), near = at(mid, 2.0, z); if (!centre || !near) return;
      const size = Math.max(17, Math.abs(centre.y - near.y) / centre.k * 1.25);
      ink.g.textBaseline = 'middle';
      if (gun) {
        const cs = IMGS.weaponIcons.height, s = size * 3 * centre.k, top = at(mid, bob, z);
        if (top) ink.g.drawImage(IMGS.weaponIcons.img || IMGS.weaponIcons, wi * cs, 0, cs, cs, top.x - s / 2, top.y - s / 2, s, s);
        write((WEAPONS[wi] || WEAPONS[0]).name, centre, size * 0.55, '#fff', '#07304d');
      } else write(spent ? '0' : kind === 'add' ? (val >= 0 ? '+' + val : String(val)) : 'x' + val, centre, size, '#fff', good ? '#07304d' : '#4d0f06');
      ink.g.textBaseline = 'alphabetic';
    });
  }
}

function drawEffects(dt) {
  pickups.each(p => {                                                // an orb: a white heart in a coloured shell, on a thread of light you see from far off
    const k = ORB[p.kind], x = laneX(p.x, p.y), z = laneZ(p.y), beat = 1 + 0.18 * Math.sin(G.t * 6 + p.x), y = 0.9 + 0.18 * Math.sin(G.t * 3 + p.x);
    glow.add(x, y, z, 2.6 * beat, ...k, 0.5); glow.add(x, y, z, 1.15, ...k, 1); glow.add(x, y, z, 0.5, 1, 1, 1, 1); glow.add(x, 0.08, z, 2.2, ...k, 0.35);
    for (let i = 1; i < 5; i++) glow.add(x, y + i * 0.55, z, 0.42 - i * 0.05, ...k, 0.5 - i * 0.09);
  });
  sparks = sparks.filter(o => (o.t += dt) < 0.22).slice(-40);           // a plasma ball breaks
  for (const o of sparks) { const f = o.t / 0.22; glow.add(o.x, 1, o.z, 1.6 + f * 2.6, 1, 0.42, 0.08, 0.7 * (1 - f)); glow.add(o.x, 1, o.z, 1.1 * (1 - f), 1, 0.9, 0.6, 1 - f); }
  taken = taken.filter(o => (o.t += dt) < 0.45);
  for (const o of taken) { const f = o.t / 0.45; for (let i = 0; i < 6; i++) { const a = i * 1.05 + f * 5, r = 0.4 + f * 1.3; glow.add(squadX + Math.cos(a) * r, 0.5 + f * 2.4, Math.sin(a) * r, 0.7 * (1 - f), ...ORB[o.kind], 1 - f); } }
  for (const s of strikes) {
    const k = 1 - Math.max(0, Math.min(1, s.t / (s.boom ? 0.42 : 0.6))), x = laneX(s.x, s.y), z = laneZ(s.y), r = s.r * 0.034;
    glow.add(x, 1 + k * 1.2, z, r * (2.2 + 3.2 * k), 1, 0.62 - 0.3 * k, 0.22, 1 - k);
    glow.add(x, 1, z, r * 1.6, 1, 0.95, 0.8, Math.max(0, 1 - k * 2.2));
    if (!s.smoked) { s.smoked = true; for (let i = 0; i < 5; i++) smoke.push({ x: x + (Math.random() - 0.5) * r, y: 0.8, z: z + (Math.random() - 0.5) * r, t: 0, life: 1.1 + Math.random() * 0.6, size: r * 1.6, dark: 0.16 }); }
    if (!s.boom) for (let i = 0; i < 9; i++) glow.add(x, i * 2.2, z, 2.4 * (1 - k), 0.6, 0.9, 1, 1 - k);
  }
  for (const a of arcs) arms.lightning(laneX(a.x1, a.y1), laneZ(a.y1), laneX(a.x2, a.y2), laneZ(a.y2), Math.min(1, a.t / 0.14));
  let n = 0;
  splats.each(p => { if (n++ > 420) return;
    if (p.spark) glow.add(laneX(p.x, p.y), 0.8, laneZ(p.y), 0.35, 1, 0.65, 0.25, Math.max(0, p.a));
    else { tint.set(p._col || (p.red ? '#a02018' : '#4c9a2a')).lerp(mod.on ? tint2.set(mod.ichor) : ICHOR, 0.8); puffsDark.add(laneX(p.x, p.y), 0.35, laneZ(p.y), 0.16 + p.r * 0.07, tint.r, tint.g, tint.b, Math.max(0, p.a)); } });
  for (const l of street.lights()) if (l[3] > -75 && l[3] < 14) drawLight(...l);
  smoke = smoke.filter(s => (s.t += dt) < s.life).slice(-160);
  for (const s of smoke) { const f = s.t / s.life; puffsDark.add(s.x, s.y + f * 2.4, s.z, s.size * (1 + f * 1.6), s.dark, s.dark * 0.95, s.dark * 0.9, 0.2 * (1 - f)); }
  hazard.forEach((h, i) => { const r = rollers[i]; h.visible = !!r; if (r) { h.position.set(laneX(r.x, r.y), 0.6, laneZ(r.y)); h.rotation.x = G.t * 6; h.material.color.set(r.armored ? '#565d66' : '#a34b2a'); } });
  ink.street(at => dmgnums.each(d => write(String(d.val), at(laneX(d.x, d.y), 2.4, laneZ(d.y)), 24, d.val >= 10 ? '#ff9a2b' : '#ffffff', '#3a1604')));
}

// The living lights of the scenery: burning wrecks, lamps, chimneys and the glow of signs and slime.
function drawLight(kind, x, y, z, color, size) {
  const { lamps } = look.light;
  if (kind === 'glow') { tint.set(color); const k = (look.bio ? 0.1 : 0.34) + 0.05 * Math.sin(G.t * 2.4 + x + z * 0.3); glow.add(x, y, z, size, tint.r, tint.g, tint.b, k); return; }
  if (kind === 'lamp') { if (lamps) { glow.add(x, y, z, 2.6, 1, 0.72, 0.36, 0.8 * lamps); glow.add(x, 0.3, z, 9, 0.5, 0.32, 0.14, 0.42 * lamps); } return; }
  if (kind === 'fire') {
    for (let i = 0; i < 6; i++) { const f = (G.t * 0.9 + i / 6 + x) % 1; glow.add(x + Math.sin(i * 9 + G.t * 3) * 0.5, y + f * 2.4, z + Math.cos(i * 7) * 0.4, 1.7 * (1 - f * 0.7), 1, 0.36 + 0.14 * (1 - f), 0.05, 0.42 * (1 - f)); }
    glow.add(x, 0.4, z, 11 + Math.sin(G.t * 13 + x) * 0.6, 0.5, 0.17, 0.03, lamps ? 0.5 : 0.22);
  }
  const up = kind === 'fire' ? 2 : 0;
  for (let i = 0; i < 7; i++) { const f = (G.t * 0.16 + i / 7) % 1; puffsDark.add(x + f * 3.4 + Math.sin(i * 5) * 0.4, y + up + f * 10, z - f * 2, 2.2 + f * 5.5, 0.09, 0.08, 0.08, 0.42 * Math.sin(f * 3.14)); }
}

function progress() {
  if (G.state !== 'play' || G.boss) return;
  ink.panel((W, H) => {
    const { g } = ink, w = Math.min(320, W * 0.34), l = (W - w) / 2, y = W > H ? 18 : 104, p = Math.max(0, Math.min(1, G.levelT / levelDuration(G.level - 1)));
    g.fillStyle = 'rgba(8,10,14,.7)'; g.fillRect(l - 3, y - 3, w + 6, 15);
    g.fillStyle = '#e8b21c'; g.fillRect(l, y, w * p, 9);
    write('☠', { x: l + w + 18, y: y + 11, k: 1 }, 20, '#ff6a52', '#0b0f14', '900', false);
  });
}

// In a headset the game's own numbers are hidden with the flat page, so they are written on the glass in front of the player.
function headsetNumbers(w) {
  const { g } = ink, k = 1, name = (EDIT.env[G.level - 1] || {}).name || 'LEVEL ' + G.level;
  g.textAlign = 'left'; write(`⬡ ${bonus.count(G.squad).n}`, { x: 330, y: 92, k }, 40, '#8fe0ff'); write(WEAPONS[G.weapon].name, { x: 330, y: 130, k }, 24, '#ffffff');
  g.textAlign = 'right'; write(`${G.credits} CR`, { x: w - 330, y: 92, k }, 32, '#ffd75e'); write(name, { x: w - 330, y: 130, k }, 22, '#ffffff');
  g.textAlign = 'center';
  if (G.streak > 1 && G.streakT > 0) { write(String(G.streak), { x: w / 2, y: 148, k }, 58, '#ffffff'); write('KILL STREAK', { x: w / 2, y: 176, k }, 18, '#99ffff'); }
  if (G.cueT > 0 && G.cueText && !bonus.busy) { g.globalAlpha = Math.min(1, G.cueT * 1.25); write(G.cueText, { x: w / 2, y: 300, k }, Math.min(64, w * 1.1 / G.cueText.length), G.cueCol); g.globalAlpha = 1; }
}

function drawStreet(eyes) {
  const w = innerWidth, h = innerHeight, dots = v => { for (const d of [glow, puffsDark]) d.points.material.uniforms.px.value = v; }, tall = h * renderer.getPixelRatio() / 2;
  if (!eyes) {
    dots(tall * camera.projectionMatrix.elements[5]);
    renderer.render(scene, camera);
    ink.flush([{ camera, x: 0, w: ink.canvas.width, h: ink.canvas.height }]);
    return;
  }
  const W = ink.canvas.width / 2;
  renderer.setScissorTest(true);
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  view.eyes.forEach((eye, i) => {
    renderer.setViewport(i * w / 2, 0, w / 2, h); renderer.setScissor(i * w / 2, 0, w / 2, h);
    dots(tall * eye.projectionMatrix.elements[5]);
    renderer.render(scene, eye);
  });
  renderer.shadowMap.autoUpdate = true;
  // Which head position this picture was made for, as black and white squares in its corner: the headset turns the picture by the difference.
  const { across, up, sure, bits } = MARK;
  [...sure, ...Array.from({ length: bits }, (_, i) => (eyes.id >> i) & 1)].forEach((on, i) => {
    renderer.setScissor(i * w / across, 0, w / across, h / up); renderer.setClearColor(on ? 0xffffff : 0, 1); renderer.clear(true, false, false);
  });
  renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h);
  ink.flush(view.eyes.map((eye, i) => ({ camera: eye, x: i * W, w: W, h: ink.canvas.height, rig: view.rig, scale: view.scale })));
}

// The headset sends its eyes with the controls (quest.js); a round is then drawn for both of them, everything else stays on the flat screen.
function setVr(on) {
  if (on === inVr) return;
  inVr = on;
  document.body.classList.toggle('vr', on);
  fitCity();
  watched = frames = 0;
  if (window.CITY3D.onVr) window.CITY3D.onVr(on);
}

function render() {
  if (!ready || !['play', 'boss', 'perk'].includes(G.state)) return false;
  drawn = true;
  const eyes = window.CITY3D.eyes;
  setVr(!!eyes && !G.paused && G.state !== 'perk');
  const now = performance.now() / 1000, still3 = G.paused || G.state === 'perk', dt = still3 ? 0 : Math.min(0.05, now - lastT);
  if (!still3) keepPace(now - lastT);
  lastT = now;
  renderer.domElement.style.display = ink.canvas.style.display = 'block';
  document.body.classList.add('city');
  setPlace(G.level);
  street.roll((G.scrollT || 0) * CFG.scrollSpd * M);
  const shake = inVr ? 0 : Math.min(1, (G.shake || 0) * 0.02), back = camera.userData.back;
  camX += (squadX * 0.32 - camX) * Math.min(1, dt * 5);
  const near = view.place(dt, camX, squadX + leadX, leadZ, back, shake, inVr ? eyes.pair : null);
  const away = Math.hypot(EYE.y, EYE.z) * (back - 1) * (1 - near);  // stepping back must not thicken the haze
  scene.fog.near = look.light.near + away; scene.fog.far = look.light.far + away;
  drawGates();
  drawSquad3(dt);
  drawEnemies(dt);
  drawShots();
  cars.draw();
  drawEffects(dt);
  progress();
  if (inVr) ink.panel(headsetNumbers);
  bonus.draw(dt, squadX, half, view.zoom, inVr);
  glow.end(); puffsDark.end(); lines.end();
  drawStreet(inVr ? eyes : null);
  return true;
}

// ---- hooks into the game ----
function hook(name, make) { const old = window[name]; window[name] = make(old); }
hook('draw', old => function draw() {
  drawn = false; old();
  if (!ready) return;
  const canvas = renderer.domElement;
  if (!drawn) { setVr(false); bonus.stop(); }
  if (drawn) { canvas.style.zIndex = 0; return; }
  document.body.classList.remove('city');
  ink.canvas.style.display = 'none';
  if (!SHOW.busy) canvas.style.display = 'none';
});
// A cleared level: the game's fireworks, drawn here with the street's own renderer and heard through the city's sound.
const fireworks = new Fireworks(SHOW.FOV), flatPaint = SHOW.paint;
SHOW.sound = sound.clip;
SHOW.paint = lights => {
  if (!ready) { flatPaint(lights); return; }
  const canvas = renderer.domElement;
  SHOW.amount = [1, 1, 0.7, 0.5][quality] ?? 0.5;
  if (['play', 'boss', 'perk'].includes(G.state)) return;              // the street has the canvas
  canvas.style.display = lights ? 'block' : 'none';
  if (!lights) return;
  canvas.style.zIndex = 3;
  renderer.setClearColor(0, 0);
  fireworks.draw(renderer, innerWidth / innerHeight, lights);
};
hook('update', old => dt => { old(dt); if (ready && !G.paused && (G.state === 'play' || G.state === 'boss')) { const roll = G.boss && G.boss.landed ? 0 : CFG.scrollSpd * M * dt; cars.update(dt, roll); arms.update(dt, roll); } });
hook('grenadeBlast', old => b => { if (ready && b.tier === 12 && b.rocketArt) arms.pull(b); else old(b); });
hook('fire', old => dt => { sound.weapon = G.weapon; try { old(dt); } finally { sound.weapon = -1; } });
modHooks(hook);
makeScreens({ hook, sound, ready: () => ready });
hook('worldCfg', old => () => ({ ...old(), approachMul: RUSH }));
// A barrier: what it really gave is read off the squad before and after the game's own rule.
hook('gatePass', old => gate => {
  if (!ready || gate.spent) { old(gate); return; }
  const y = gate.y + gate.h, r = gateRect({ lane: gate.lane, y }), before = { squad: G.squad, weapon: G.weapon };
  passing = gate;
  try { old(gate); } finally { passing = null; }
  if (G.squad > 0) bonus.start(verdict(gate, before, { squad: G.squad, weapon: G.weapon }, CFG.squadMax), { x0: laneX(r.x, y), x1: laneX(r.x + r.w, y), z: Math.min(0, laneZ(y)) });
});
hook('sfx', old => name => { if (passing && name === 'gate') return; old(name); });     // the barrier has its own sound here
// The pointer steers in the street itself: the squad runs to the spot under the finger. Read in the high view at any zoom, so a finger
// always means the same place on the road, and across at the squad's own row, so moving up or down does not push the squad sideways.
const row = new THREE.Vector3();
for (const fresh of ['startRun', 'levelStart']) hook(fresh, old => (...a) => { bonus?.stop(); cars?.clear(); arms?.clear(); return old(...a); });   // no old barrier show over a new round
hook('px2game', old => e => {
  if (!ready || !['play', 'boss'].includes(G.state)) return old(e);
  const { high } = view;
  v.set(e.clientX / innerWidth * 2 - 1, row.set(0, 0, 0).project(high).y, 0.5).unproject(high).sub(high.position);
  const x = high.position.x + v.x * (-high.position.y / v.y);
  return CFG.W / 2 + x / LANE * roadHalfWidthAtY(playerY());
});
CFG.scrollSpd = SCROLL;
hook('orbTaken', () => p => { taken.push({ kind: p.kind, t: 0 }); sound.play('orb', 0, 0); });
hook('bossStep', () => B => { G.shake = Math.max(G.shake, 5); sound.play('boss_step', laneX(B.x, B.y), laneZ(B.y)); });
const logo = new Image(); logo.src = 'assets/city/logo.webp';             // the title screen draws it in place of the plain words
window.CITY3D = { render, mod, setMod, sound, logo, view, get cars() { return cars; }, eyes: null, onVr: null, info: () => ready && { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, place, quality, ...swarm.info() } };
start().catch(e => { console.error('city: ' + (e && e.stack || e)); }).finally(() => $('#boot') && $('#boot').remove());   // the loading logos go when there is a game to see
