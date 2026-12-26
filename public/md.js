// Quill Delta to Markdown (used by the browser and the tests)
function toMarkdown(delta) {
  let out = '', line = '', n = 0;
  for (const op of delta.ops) {
    if (typeof op.insert !== 'string') continue;
    const a = op.attributes || {};
    op.insert.split('\n').forEach((text, i) => {
      if (i) {
        n = a.list === 'ordered' ? n + 1 : 0;
        const prefix = a.header ? '#'.repeat(a.header) + ' ' : a.list === 'bullet' ? '- ' : n ? n + '. ' : '';
        out += prefix + line + '\n';
        line = '';
      }
      if (!text.trim()) { line += text; return; }
      const [, before, core, after] = text.match(/^(\s*)(.*?)(\s*)$/);
      let t = core;
      if (a.bold) t = '**' + t + '**';
      if (a.italic) t = '*' + t + '*';
      if (a.underline) t = '<u>' + t + '</u>';
      line += before + t + after;
    });
  }
  return out + line;
}
if (typeof module !== 'undefined') module.exports = toMarkdown;