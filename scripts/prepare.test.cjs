const { test } = require('node:test');
const assert = require('node:assert/strict');
const { resolveCatalog } = require('./prepare.cjs');
test('resolve references while retaining category-specific metadata and relations', () => {
  const tool_map = { title: 'Map', categories: [
    {id:'a', commands:[{name:'a',description:'tool',hosts:['h'],tags:['x'],section:'one'}],relations:[]},
    {id:'b', commands:[{name:'a',hosts:['j']},{name:'b',description:'another'}],relations:[{from:'a',to:'b'}]}
  ] };
  const result = resolveCatalog({tool_map});
  assert.deepEqual(result.categories[1].commands[0],{name:'a',description:'tool',hosts:['j']});
  assert.deepEqual(result.categories[1].relations,tool_map.categories[1].relations);
  assert.deepEqual(tool_map.categories[1].commands[0],{name:'a',hosts:['j']});
});
test('embedded catalog contains nonempty commands and category relations', () => {
  const catalog = require('../catalog.json');
  assert.ok(catalog.categories.length > 0);
  for (const category of catalog.categories) {
    const names = new Set(category.commands.map(c => c.name));
    for (const edge of category.relations) {
      assert.ok(names.has(edge.from) && names.has(edge.to), category.name);
    }
  }
});
