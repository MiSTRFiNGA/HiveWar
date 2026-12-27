// The Alien mod (CHEATS, then MODS): the whole game turned over to the Vhorr, an original brood of our own. For home only: its files lie in
// assets/personal/alien/, which is not in git and is left out of every ordinary build. Without them the switch is not even shown.
/* global CODEX, EDIT, G, codexPages */
export const HOME = 'assets/personal/alien/', KEY = 'hivewar.mod.alien';
const BODY = { rotter: 'stalker', shambler: 'stalker', cyber_mutant: 'stalker', psychoid: 'stalker', runner: 'lasher', crawler: 'skitter', slime: 'skitter', node_spawn: 'skitter',
  brute: 'bulwark', armored_dead: 'bulwark', mutant_enforcer: 'bulwark', zombie_colossus: 'bulwark', necro_node: 'matriarch', praetorian: 'bulwark', soldier: 'soldier', egg_cluster: 'cocoon', pod: 'cocoon', bio_mound: 'cocoon' };
const NAMES = { stalker: 'Vhorr Stalker', lasher: 'Vhorr Lasher', skitter: 'Vhorr Skitter', bulwark: 'Vhorr Bulwark' };
const WHO = ['stalker', 'skitter', 'stalker', 'skitter', 'skitter', 'stalker', 'stalker', 'lasher', 'skitter', 'bulwark', 'bulwark', 'stalker', 'bulwark', 'bulwark', 'skitter', 'skitter', 'stalker'];
const PLACES = ['Lost Outpost', 'Drowned City', 'Brood Quarter', 'Spire Growth', 'Shell Works', 'Amber Core', 'Coral Gate', 'Spiral Halls', 'The Hatchery', 'Matriarch’s Throne'];
const VOICE = { snarl: ['hiss', 3], scream: ['screech', 3], die: ['death', 3], hurt: ['acid', 2] };
// Three weathers of their world, over the ten levels: green storm, violet night, amber glow.
const WEATHER = [{ sky: '#16393b', fog: '#1f4a4a', sun: '#c9fff0', amb: '#5c9c98', ground: '#4a3a1c' }, { sky: '#241d3f', fog: '#30284f', sun: '#cdbcff', amb: '#7a70ad', ground: '#1c4a44' }, { sky: '#3d2814', fog: '#4b341c', sun: '#ffdca0', amb: '#a98a5a', ground: '#17413f' }];

const wanted = () => { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
export const mod = { on: false, has: false, ichor: '#1f7f74' };

const renamed = {};
// The brood's name for a place is only shown: whatever writes the settings down (saving, the game editor's export) gets the game's own name.
function rename(env, name) {
  const own = env.name; env.name = name;
  Object.defineProperty(env, 'toJSON', { value() { return { ...this, name: this.name === name ? own : this.name }; } });
}
export function modHooks(hook) {
  hook('bossName', old => B => bossTitle(B.queen) || old(B));
  hook('drawCodexToast', old => () => { if (['perk', 'debrief', 'shop'].includes(G.state)) return; G.newCodexTitle = renamed[G.newCodexTitle] || G.newCodexTitle; old(); });
}

// Asks once, at the start, whether the files are here and whether Eric has it switched on.
export async function readMod() {
  try { mod.has = (await fetch(HOME + 'mod.json')).ok; } catch (e) { mod.has = false; }         // not in this build
  mod.on = mod.has && wanted();
  if (!mod.on) return;
  codexPages();                                                         // the bestiary's pages are first written with the game's own names
  CODEX.forEach((c, i) => { renamed[c.name] = NAMES[WHO[i]]; c.name = NAMES[WHO[i]] || c.name; });
  PLACES.forEach((name, i) => { if (EDIT.env[i]) rename(EDIT.env[i], name); });
}
export function setMod(on) { localStorage.setItem(KEY, on ? '1' : '0'); location.reload(); }

// One body: the brood's when the mod is on and it has been made, else the game's own.
const got = {};
export async function bodyOf(name, load, base) {
  const own = () => Promise.all([load.buffer(`${base}${name}.bin`), load.texture(`${base}${name}.jpg`)]), n = mod.on && BODY[name];
  if (!n) return own();
  try { return await (got[n] ||= Promise.all([load.buffer(`${HOME}${n}.bin`), load.texture(`${HOME}${n}.jpg`)])); } catch (e) { console.warn(`mod: ${n} is not made yet`); return own(); }
}
export const lightOf = (look, level) => (mod.on ? { ...look, bio: Math.max(1.2, look.bio || 0), light: { ...look.light, ...WEATHER[(level - 1) % 3], ambK: Math.max(1.5, look.light.ambK * 0.95), lamps: Math.max(0.5, look.light.lamps) } } : look);
export const floats = name => (mod.on && BODY[name] ? 0 : null);
export const bossTitle = queen => (mod.on ? (queen ? 'THE MATRIARCH' : 'VHORR BULWARK') : null);
// Where a sound comes from: kind1..n of the game, or one of the brood's own voices.
export function voice(clip) {
  const m = /^([a-z]+)(\d+)$/.exec(clip), v = mod.on && m && VOICE[m[1]];
  return v ? `${HOME}snd/${v[0]}${(m[2] - 1) % v[1] + 1}.mp3` : null;
}
