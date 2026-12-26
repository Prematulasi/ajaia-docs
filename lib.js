const USERS = ['alice@demo.com', 'bob@demo.com', 'carol@demo.com'];
const isOwner = (doc, user) => doc.owner === user;
const canAccess = (doc, user) => isOwner(doc, user) || doc.sharedWith.includes(user);

// Turns .txt / basic Markdown into a Quill Delta
function toDelta(text, markdown) {
  const ops = [];
  for (const line of text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n')) {
    let body = line, block, m;
    if (markdown) {
      if ((m = line.match(/^(#{1,3})\s+(.*)/))) { block = { header: m[1].length }; body = m[2]; }
      else if ((m = line.match(/^[-*]\s+(.*)/))) { block = { list: 'bullet' }; body = m[1]; }
      else if ((m = line.match(/^\d+\.\s+(.*)/))) { block = { list: 'ordered' }; body = m[1]; }
    }
    for (const part of markdown ? body.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/) : [body]) {
      if (!part) continue;
      if (markdown && /^\*\*[^*]+\*\*$/.test(part)) ops.push({ insert: part.slice(2, -2), attributes: { bold: true } });
      else if (markdown && /^\*[^*]+\*$/.test(part)) ops.push({ insert: part.slice(1, -1), attributes: { italic: true } });
      else ops.push({ insert: part });
    }
    ops.push(block ? { insert: '\n', attributes: block } : { insert: '\n' });
  }
  return { ops };
}
module.exports = { USERS, isOwner, canAccess, toDelta };
