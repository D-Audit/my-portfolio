// Generates the site's mark from the owner's EVM address.
// The address's hex digits fill a mirrored 7x7 grid: a digit >= 7 turns a cell on.
// Usage: node scripts/make-mark.js  -> writes assets/img/mark.svg and favicon.svg,
//        and prints the inline <svg> used in index.html.
const fs = require('fs');
const path = require('path');

const ADDRESS = '0x2e7c2c25Ef890255abFBCCE2d1367cCfA93ac41D';
const SUN = '#f2c14e';
const INK = '#0b0c10';

const nibbles = [...ADDRESS.slice(2).toLowerCase()].map(c => parseInt(c, 16));
const N = 7;
const HALF = 4;
const cells = [];
for (let r = 0; r < N; r++) {
  for (let c = 0; c < N; c++) {
    const src = c < HALF ? c : N - 1 - c;
    if (nibbles[r * HALF + src] >= 7) cells.push([c, r]);
  }
}

const rects = (offset = 0) =>
  cells
    .map(([c, r], i) => `<rect x="${c + offset}" y="${r + offset}" width="1" height="1" style="--i:${i}"/>`)
    .join('');

const inline = `<svg class="mark" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges" aria-hidden="true">${rects()}</svg>`;

const standalone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges"><g fill="${SUN}">${rects()}</g></svg>\n`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N + 2} ${N + 2}" shape-rendering="crispEdges"><rect width="${N + 2}" height="${N + 2}" rx="1.6" fill="${INK}"/><g fill="${SUN}">${rects(1)}</g></svg>\n`;

const out = path.join(__dirname, '..', 'assets', 'img');
fs.writeFileSync(path.join(out, 'mark.svg'), standalone);
fs.writeFileSync(path.join(out, 'favicon.svg'), favicon);
console.log(inline);
