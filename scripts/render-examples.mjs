// Renders the README example images into assets/ from the built library.
// Run with: npm run examples
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { mkdirSync, writeFileSync } from 'node:fs';
import Avatar from '../dist/index.js';

const NAMES = ['Atlas', 'Nova', 'Scout', 'Echo', 'Juno', 'Sage', 'Orbit', 'Pilot'];
const FACE = 96;
const GAP = 16;

// All faces of one image are rendered in a single tree so their ids stay unique.
const strip = (faces) => {
  const width = faces.length * FACE + (faces.length - 1) * GAP;
  return renderToStaticMarkup(
    h(
      'svg',
      { xmlns: 'http://www.w3.org/2000/svg', width, height: FACE, viewBox: `0 0 ${width} ${FACE}` },
      faces.map((props, i) => h(Avatar, { key: i, size: FACE, x: i * (FACE + GAP), y: 0, ...props })),
    ),
  );
};

const images = {
  'flat.svg': strip(NAMES.map((name) => ({ name, variant: 'flat' }))),
  'plush.svg': strip(NAMES.map((name) => ({ name, variant: 'plush' }))),
  'glass.svg': strip(NAMES.map((name) => ({ name, variant: 'glass' }))),
  'jelly.svg': strip(NAMES.map((name) => ({ name, variant: 'jelly' }))),
  'matrix.svg': strip(NAMES.map((name) => ({ name, variant: 'matrix' }))),
  'states.svg': strip(
    ['idle', 'thinking', 'speaking'].flatMap((state) => [
      { name: 'Nova', variant: 'flat', state },
      { name: 'Nova', variant: 'plush', state },
    ]),
  ),
  'background.svg': strip([
    ...NAMES.slice(0, 4).map((name) => ({ name, background: true })),
    ...NAMES.slice(4).map((name) => ({ name, background: true, square: true })),
  ]),
  'palette.svg': strip(
    NAMES.map((name) => ({
      name,
      colors: ['#264653', '#2A9D8F', '#E9C46A', '#F4A261', '#E76F51'],
    })),
  ),
};

mkdirSync(new URL('../assets/', import.meta.url), { recursive: true });
for (const [file, svg] of Object.entries(images)) {
  writeFileSync(new URL(`../assets/${file}`, import.meta.url), svg + '\n');
  console.log(`assets/${file}  ${(svg.length / 1024).toFixed(1)} kB`);
}
