// Resolve category name references from the blog-owned catalog for the embedded view.
const fs = require('node:fs');
const path = require('node:path');
const source = 'https://raw.githubusercontent.com/clang-engineer/clang-engineer.github.io/main/data/tool-catalog.json';
function resolveCatalog(data) {
  const map = structuredClone(data.tool_map);
  if (!Array.isArray(map?.categories) || !map.categories.length) throw new Error('Invalid tool map');
  const definitions = new Map();
  for (const category of map.categories) for (const command of category.commands) {
    if (command.description && !definitions.has(command.name.toLowerCase())) {
      const { hosts, tags, section, ...definition } = command;
      definitions.set(command.name.toLowerCase(), definition);
    }
  }
  for (const category of map.categories) {
    category.commands = category.commands.map(command => ({ ...definitions.get(command.name.toLowerCase()), ...command }));
  }
  return map;
}
async function main() {
  const filename = process.argv[2] || process.env.CATALOG;
  let data;
  if (filename) data = fs.readFileSync(filename, 'utf8');
  else {
    const response = await fetch(source, { signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error('Catalog HTTP ' + response.status);
    data = await response.text();
  }
  const map = resolveCatalog(JSON.parse(data));
  const target = path.resolve(__dirname, '../catalog.json');
  fs.writeFileSync(target, JSON.stringify(map, null, 2) + '\n');
}
if (require.main === module) main().catch(err => { console.error(err.message); process.exitCode = 1; });
module.exports = { resolveCatalog };
