// The campaign's ten places, in Eric's order (EDIT.env names): out of the city, into the hive, down to the Queen.
// Day fades as the squad goes on. `sky, fog` colours; near/far = where the haze starts and ends; `from` = where the sun or moon stands.
import { cityBlock } from './blocks_city.js';
import { outpostBlock, factoryBlock, reactorBlock, gateBlock, shellBlock, broodBlock, queenBlock } from './blocks_hive.js';

const day =   { sky: '#a9c6d8', fog: '#b9c9cf', near: 38, far: 105, sun: '#fff0d2', sunK: 3.1, amb: '#b9cfe6', ground: '#8a7a66', ambK: 1.75, windows: 0, lamps: 0, from: [-22, 34, 14] };
const dusk =  { sky: '#7f8893', fog: '#59616b', near: 20, far: 86, sun: '#ffd9b4', sunK: 3.4, amb: '#8fa3bd', ground: '#33302f', ambK: 0.9, windows: 0.55, lamps: 0.35, air: 0.85, from: [-13, 17, -34] };
const night = { sky: '#1b2536', fog: '#26303f', near: 28, far: 88, sun: '#9fc0ff', sunK: 1.7, amb: '#6d80b0', ground: '#5a463c', ambK: 2.2, windows: 1.6, lamps: 1, from: [-18, 32, 10] };
// Later streets, same bone and machine growth: neon in the rain, then a district choked by it under a sick sky.
const rainy = { ...night, sky: '#1a2029', fog: '#222a35', near: 22, far: 84, sun: '#a9bfe6', sunK: 2.1, amb: '#7284a6', ground: '#2b2a30', ambK: 1.3, air: 0.7, from: [-14, 20, -30] };
const choked = { ...dusk, sky: '#5e6660', fog: '#3f4744', near: 18, far: 78, sun: '#d9e0c0', sunK: 2.9, amb: '#83968f', ground: '#2c2f2c', windows: 0.25, lamps: 0.25 };
const hive = (sky, sun, amb, ground, more) => ({ ...night, sky, fog: sky, sun, amb, ground, sunK: 2.3, ambK: 2.5, windows: 1.1, ...more });

export const LEVELS = [
  { build: outpostBlock, light: day },
  { build: cityBlock, light: dusk, van: true, bio: 0.8 },
  { build: cityBlock, light: rainy, neon: true, tall: 1, bio: 0.95, hero: 'neon_tower' },
  { build: cityBlock, light: choked, tall: 1, bio: 1.35, hero: 'spire' },
  { build: factoryBlock, light: hive('#54503a', '#ffd08a', '#a8a68a', '#5a4a38', { near: 34, far: 98 }), roots: 0.45 },
  { build: reactorBlock, light: hive('#12301c', '#c8ffd0', '#74b088', '#3a5a40') },
  { build: gateBlock, light: hive('#25444a', '#d4f4e0', '#86b4ac', '#46583c', { near: 36, far: 105 }) },
  { build: shellBlock, light: hive('#1f4a44', '#c4ffe8', '#7cb8a8', '#3a5648') },
  { build: broodBlock, light: hive('#33202c', '#ffd8c8', '#b890a8', '#5a4a30') },
  { build: queenBlock, light: hive('#0f4850', '#d0fff8', '#78b8bc', '#4a5040', { near: 30, far: 96 }) },
];
export const levelOf = n => LEVELS[(n - 1) % LEVELS.length];
