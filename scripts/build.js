// Copies the site into public/ for hosts that expect a build output folder (Vercel).
// No dependencies. Usage: node scripts/build.js
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'public');
const include = ['index.html', 'resume.pdf', 'resume.html', 'sw.js', 'assets'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const item of include) {
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}
console.log('Built site into public/');
