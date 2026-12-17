// Renders the README hero images (dark and light) into assets/ from the built library.
// Run with: npm run examples
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { mkdirSync, writeFileSync } from 'node:fs';
import Avatar from '../dist/index.js';

const WIDTH = 1280;
const HEIGHT = 480;

// 5x7 dot-matrix lettering for the title.
const FONT = {
  d: ['00001', '00001', '01101', '10011', '10001', '10011', '01101'],
  o: ['00000', '00000', '01110', '10001', '10001', '10001', '01110'],
  t: ['01000', '01000', '11100', '01000', '01000', '01001', '00110'],
  f: ['00110', '01001', '01000', '11100', '01000', '01000', '01000'],
  a: ['00000', '00000', '01110', '00001', '01111', '10001', '01111'],
  c: ['00000', '00000', '01110', '10001', '10000', '10001', '01110'],
  e: ['00000', '00000', '01110', '10001', '11111', '10000', '01110'],
  s: ['00000', '00000', '01111', '10000', '01110', '00001', '11110'],
};
const TITLE = 'dotfaces';
const LETTER_COLORS = ['#3D8BF5', '#3DBE7A', '#F2B63D', '#F58A3C', '#F04F4F', '#EC4F9E', '#8B5CF6', '#2FB3A6'];
const STEP = 14;
const DOT = 5.8;

const FACES = [
  { name: 'Atlas', variant: 'plush', size: 104, x: 64, y: 44, rotate: -7, state: 'thinking' },
  { name: 'Nova', variant: 'glass', size: 92, x: 196, y: 150, rotate: 5 },
  { name: 'Scout', variant: 'matrix', size: 88, x: 74, y: 248, rotate: 6 },
  { name: 'Echo', variant: 'flat', size: 64, x: 212, y: 308, rotate: -6 },
  { name: 'Juno', variant: 'jelly', size: 78, x: 118, y: 372, rotate: 4, state: 'speaking' },
  { name: 'Sage', variant: 'jelly', size: 100, x: 1112, y: 52, rotate: 8 },
  { name: 'Orbit', variant: 'flat', size: 68, x: 984, y: 112, rotate: -5, state: 'speaking' },
  { name: 'Pilot', variant: 'plush', size: 92, x: 1038, y: 196, rotate: -4 },
  { name: 'Iris', variant: 'glass', size: 88, x: 1136, y: 296, rotate: 7, state: 'thinking' },
  { name: 'Kai', variant: 'matrix', size: 84, x: 960, y: 306, rotate: -8 },
  { name: 'Lumen', variant: 'glass', size: 72, x: 512, y: 36, rotate: -4 },
  { name: 'Mira', variant: 'flat', size: 58, x: 700, y: 52, rotate: 6 },
  { name: 'Rune', variant: 'jelly', size: 66, x: 404, y: 372, rotate: -6 },
  { name: 'Tess', variant: 'plush', size: 84, x: 590, y: 352, rotate: 3, state: 'thinking' },
  { name: 'Vega', variant: 'matrix', size: 74, x: 780, y: 372, rotate: -5 },
];

const THEMES = {
  dark: { grid: '#3b4350', gridOpacity: 0.7 },
  light: { grid: '#b8c1cc', gridOpacity: 0.8 },
};

const title = () => {
  const letterWidth = 5 * STEP;
  const gap = STEP;
  const total = TITLE.length * letterWidth + (TITLE.length - 1) * gap - (STEP - DOT * 2);
  const left = (WIDTH - total) / 2 + DOT;
  const top = (HEIGHT - 7 * STEP) / 2 + DOT + 2;
  const dots = [];
  [...TITLE].forEach((letter, li) => {
    FONT[letter].forEach((row, y) => {
      [...row].forEach((cell, x) => {
        if (cell !== '1') return;
        const column = li * 6 + x;
        dots.push(
          h('circle', {
            key: `${li}-${x}-${y}`,
            className: 'd',
            cx: (left + li * (letterWidth + gap) + x * STEP).toFixed(1),
            cy: (top + y * STEP).toFixed(1),
            r: DOT,
            fill: LETTER_COLORS[li],
            style: { animationDelay: `${(column * 0.07).toFixed(2)}s` },
          }),
        );
      });
    });
  });
  return h('g', null, dots);
};

const hero = (theme) => {
  const { grid, gridOpacity } = THEMES[theme];
  const css = `
.d{transform-box:fill-box;transform-origin:center;animation:wave 4.8s ease-in-out infinite}
.f{animation:float 8s ease-in-out infinite}
@keyframes wave{0%,60%,100%{transform:scale(1)}30%{transform:scale(1.22)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@media (prefers-reduced-motion:reduce){.d,.f{animation:none}}
`;
  return renderToStaticMarkup(
    h(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
        width: WIDTH,
        height: HEIGHT,
        role: 'img',
        'aria-label': 'dotfaces',
      },
      h('style', null, css),
      h(
        'defs',
        null,
        h(
          'pattern',
          { id: 'grid', width: 22, height: 22, patternUnits: 'userSpaceOnUse' },
          h('circle', { cx: 1.5, cy: 1.5, r: 1, fill: grid, fillOpacity: gridOpacity }),
        ),
        h(
          'radialGradient',
          { id: 'fade', cx: 0.5, cy: 0.5, r: 0.75 },
          h('stop', { offset: 0.35, stopColor: '#fff' }),
          h('stop', { offset: 1, stopColor: '#000' }),
        ),
        h('mask', { id: 'gridmask' }, h('rect', { width: WIDTH, height: HEIGHT, fill: 'url(#fade)' })),
      ),
      h('rect', { width: WIDTH, height: HEIGHT, fill: 'url(#grid)', mask: 'url(#gridmask)' }),
      title(),
      FACES.map(({ x, y, size, rotate, ...face }, i) =>
        h(
          'g',
          { key: face.name, transform: `translate(${x} ${y}) rotate(${rotate} ${size / 2} ${size / 2})` },
          h(
            'g',
            {
              className: 'f',
              style: { animationDelay: `${-(i * 1.3).toFixed(1)}s`, animationDuration: `${7 + (i % 4)}s` },
            },
            h(Avatar, { size, ...face }),
          ),
        ),
      ),
    ),
  );
};

mkdirSync(new URL('../assets/', import.meta.url), { recursive: true });
for (const theme of Object.keys(THEMES)) {
  const svg = hero(theme);
  writeFileSync(new URL(`../assets/hero-${theme}.svg`, import.meta.url), svg + '\n');
  console.log(`assets/hero-${theme}.svg  ${(svg.length / 1024).toFixed(1)} kB`);
}
