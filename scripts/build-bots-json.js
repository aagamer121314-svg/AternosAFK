// bots/*.json profiles ko docs/bots.json me merge karta hai (GitHub Pages isi ko padhta hai).
// Usage: node scripts/build-bots-json.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'bots');
const outFile = path.join(root, 'docs', 'bots.json');

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
const profiles = files.map((f) => {
  const p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const expected = f.replace(/\.json$/, '');
  if (p.id !== expected) throw new Error(`Profile id mismatch in ${f}: ${p.id}`);
  if (!/^[a-z0-9-]+$/.test(p.id)) throw new Error(`Invalid id in ${f}: ${p.id}`);
  if (!p.name || !p.role || !p.tagline) throw new Error(`Missing fields in ${f}`);
  if (!Array.isArray(p.duties)) throw new Error(`duties must be array in ${f}`);
  return p;
});

profiles.sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99) || a.name.localeCompare(b.name));
fs.writeFileSync(outFile, JSON.stringify({
  repo: 'aagamer121314-svg/AternosAFK',
  workflow: 'bots.yml',
  branch: 'main',
  server: 'lolsmpreunited.mcsh.gg',
  updatedAt: new Date().toISOString(),
  profiles,
}, null, 2) + '\n');
console.log(`docs/bots.json: ${profiles.length} profiles`);
