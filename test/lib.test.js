const test = require('node:test');
const assert = require('node:assert');
const { canAccess, isOwner, toDelta } = require('../lib');

test('only owner and shared users get access', () => {
  const doc = { owner: 'alice', sharedWith: ['bob'] };
  assert.ok(canAccess(doc, 'alice'));
  assert.ok(canAccess(doc, 'bob'));
  assert.ok(!canAccess(doc, 'carol'));
  assert.ok(!isOwner(doc, 'bob'));
});
test('markdown import keeps structure', () => {
  const { ops } = toDelta('# Title\n- **item**', true);
  assert.deepStrictEqual(ops[1].attributes, { header: 1 });
  assert.deepStrictEqual(ops[2].attributes, { bold: true });
  assert.deepStrictEqual(ops[3].attributes, { list: 'bullet' });
});
test('markdown export keeps headings, bold and lists', () => {
  const toMarkdown = require('../public/md');
  const text = '# Title\n**item**\n- one\n1. two\n';
  assert.strictEqual(toMarkdown(toDelta(text.trimEnd(), true)), text);
});