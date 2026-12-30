// GitHub Actions ke liye profile JSON ko safe step outputs me badalta hai.
// Usage: node scripts/profile-to-env.js <profile-id> >> "$GITHUB_OUTPUT"
const fs = require('fs');
const path = require('path');

const id = String(process.argv[2] || '').trim();
if (!/^[a-z0-9-]+$/.test(id)) {
  console.error(`Invalid profile id: ${JSON.stringify(id)}`);
  process.exit(1);
}

const file = path.join(__dirname, '..', 'bots', `${id}.json`);
if (!fs.existsSync(file)) {
  console.error(`Profile not found: bots/${id}.json`);
  process.exit(1);
}

const p = JSON.parse(fs.readFileSync(file, 'utf8'));
const allowedScripts = new Set(['afk.js', 'farmer/afk.js', 'farmer2/afk.js']);
if (!allowedScripts.has(p.script)) {
  console.error(`Unsupported script in profile ${id}: ${p.script}`);
  process.exit(1);
}
if (p.id !== id) {
  console.error(`Profile id mismatch: file=${id} json=${p.id}`);
  process.exit(1);
}

function clean(v) {
  return String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').trim();
}

const out = {
  name: clean(p.name),
  script: p.script,
  bot_names: clean(p.bot_names),
  bot_slot: clean(p.bot_slot),
  emoji: clean(p.emoji || '🤖'),
};

for (const [k, v] of Object.entries(out)) {
  console.log(`${k}=${v}`);
}
