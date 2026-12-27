// The campaign's ten places, in Eric's order (EDIT.env names): out of the city, into the hive, down to the Queen.
// Day fades as the squad goes on. `sky, fog` colours; near/far = where the haze starts and ends; `from` = where the sun or moon stands.
import { cityBlock } from './blocks_city.js';
import { outpostBlock, factoryBlock } from './blocks_edge.js';
import { reactorBlock, gateBlock, shellBlock, broodBlock, queenBlock } from './blocks_deep.js';

const day =   { sky: '#a9c6d8', fog: '#b9c9cf', near: 38, far: 105, sun: '#fff0d2', sunK: 3.1, amb: '#b9cfe6', ground: '#8a7a66', ambK: 1.75, windows: 0, lamps: 0, from: [-22, 34, 14] };
const dusk =  { sky: '#7f8893', fog: '#59616b', near: 20, far: 86, sun: '#ffd9b4', sunK: 3.4, amb: '#8fa3bd', ground: '#33302f', ambK: 0.9, windows: 0.55, lamps: 0.35, air: 0.85, from: [-13, 17, -34] };
const night = { sky: '#1b2536', fog: '#26303f', near: 28, far: 88, sun: '#9fc0ff', sunK: 1.7, amb: '#6d80b0', ground: '#5a463c', ambK: 2.2, windows: 1.6, lamps: 1, from: [-18, 32, 10] };
// Later streets, same bone and machine growth: neon in the rain, then a district choked by it under a sick sky.
const rainy = { ...night, sky: '#1a2029', fog: '#222a35', near: 22, far: 84, sun: '#a9bfe6', sunK: 2.1, amb: '#7284a6', ground: '#2b2a30', ambK: 1.3, air: 0.7, from: [-14, 20, -30] };
const choked = { ...dusk, sky: '#5e6660', fog: '#3f4744', near: 18, far: 78, sun: '#d9e0c0', sunK: 2.9, amb: '#83968f', ground: '#2c2f2c', windows: 0.25, lamps: 0.25 };
// Inside the hive: no sky, cold pale light from high on one side, haze close behind. `air` is how much the wet surfaces mirror.
const deep = (haze, sun, amb, more) => ({ ...dusk, sky: haze, fog: haze, near: 20, far: 80, sun, sunK: 2.3, amb, ambK: 2.1, ground: '#4a4846', windows: 0.3, lamps: 0.5, air: 0.8, from: [-13, 30, -9], ...more });

export const LEVELS = [
  { build: outpostBlock, light: { ...day, sky: '#8f9a9f', fog: '#939c9f', near: 26, far: 100, sun: '#fff1dc', sunK: 2.6, ambK: 1.1, air: 0.7 }, bio: 0.1 },
  { build: cityBlock, cross: true, light: dusk, van: true, bio: 0.8 },
  { build: cityBlock, cross: true, light: rainy, neon: true, tall: 1, bio: 0.95, hero: 'neon_tower' },
  { build: cityBlock, cross: true, light: choked, tall: 1, bio: 1.35, hero: 'spire' },
  { build: factoryBlock, light: deep('#5b5346', '#ffd9a8', '#9a9080', { windows: 0.4, lamps: 0.6 }), bio: 0.7 },
  { build: reactorBlock, light: deep('#2f3a3f', '#d8ecff', '#7f95a3'), bio: 1 },
  { build: gateBlock, light: deep('#39434a', '#e4eefc', '#8496a6'), bio: 1 },
  { build: shellBlock, light: deep('#4b5454', '#f1ecd8', '#8b9896', { far: 90 }), bio: 1 },
  { build: broodBlock, light: deep('#3a2d2b', '#ffdcc4', '#957f7a'), bio: 1 },
  { build: queenBlock, light: deep('#262e38', '#dcebff', '#7888a0', { sunK: 2.6 }), bio: 1 },
];
export const levelOf = n => LEVELS[(n - 1) % LEVELS.length];
