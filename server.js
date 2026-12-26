const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const mammoth = require('mammoth');
const path = require('path');
const { USERS, isOwner, canAccess, toDelta } = require('./lib');

const Doc = mongoose.model('Doc', new mongoose.Schema({
  title: { type: String, required: true, maxlength: 120 },
  content: { type: Object, default: () => ({ ops: [{ insert: '\n' }] }) },
  owner: { type: String, required: true },
  sharedWith: [String],
  version: { type: Number, default: 0 }
}, { timestamps: true, minimize: false }));

const app = express();
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/users', (req, res) => res.json(USERS));

// Mock auth for the demo: the client names a seeded user
app.use('/api', (req, res, next) => {
  req.user = req.get('x-user');
  if (!USERS.includes(req.user)) return res.status(401).json({ error: 'Unknown user' });
  next();
});

const wrap = fn => (req, res, next) => fn(req, res).catch(next);
const fail = (res, code, error) => res.status(code).json({ error });
const view = (d, user) => ({ id: d.id, title: d.title, content: d.content, owner: d.owner,
  sharedWith: d.sharedWith, version: d.version, isOwner: isOwner(d, user) });
async function load(req, res) {
  const d = mongoose.isValidObjectId(req.params.id) && await Doc.findById(req.params.id);
  if (!d || !canAccess(d, req.user)) { fail(res, 404, 'Document not found'); return null; }
  return d;
}

app.get('/api/docs', wrap(async (req, res) => {
  const docs = await Doc.find({ $or: [{ owner: req.user }, { sharedWith: req.user }] })
    .select('-content').sort('-updatedAt');
  res.json(docs.map(d => view(d, req.user)));
}));
app.post('/api/docs', wrap(async (req, res) => {
  const d = await Doc.create({ title: 'Untitled document', owner: req.user });
  res.status(201).json(view(d, req.user));
}));
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 1024 * 1024 } });
app.post('/api/import', upload.single('file'), wrap(async (req, res) => {
  const ext = path.extname(req.file?.originalname || '').toLowerCase();
  if (!['.txt', '.md', '.docx'].includes(ext)) return fail(res, 400, 'Choose a .txt, .md or .docx file (max 1 MB)');
  let html, content;
  if (ext === '.docx') {
    try {
      html = (await mammoth.convertToHtml({ buffer: req.file.buffer }, { styleMap: ['u => u'] })).value;
    } catch { return fail(res, 400, 'This .docx file could not be read'); }
  } else content = toDelta(req.file.buffer.toString('utf8'), ext === '.md');
  const d = await Doc.create({ owner: req.user,
    title: path.basename(req.file.originalname, path.extname(req.file.originalname)).slice(0, 120) || 'Imported',
    content });
  // For .docx the browser turns this HTML into editor content, then saves it
  res.status(201).json({ ...view(d, req.user), html });
}));
app.get('/api/docs/:id', wrap(async (req, res) => {
  const d = await load(req, res);
  if (d) res.json(view(d, req.user));
}));
app.put('/api/docs/:id', wrap(async (req, res) => {
  if (!await load(req, res)) return;
  const { title, content, version } = req.body;
  const name = typeof title === 'string' ? title.trim() : '';
  if (!name || name.length > 120 || !Array.isArray(content?.ops) || !Number.isInteger(version))
    return fail(res, 400, 'A title (1-120 characters) and content are required');
  // Version check stops one user silently overwriting another
  const d = await Doc.findOneAndUpdate({ _id: req.params.id, version },
    { title: name, content, $inc: { version: 1 } }, { new: true });
  if (!d) return fail(res, 409, 'Someone else saved first. Copy your changes, then reopen.');
  res.json(view(d, req.user));
}));
app.post('/api/docs/:id/share', wrap(async (req, res) => {
  const d = await load(req, res);
  if (!d) return;
  if (!isOwner(d, req.user)) return fail(res, 403, 'Only the owner can share');
  const { email } = req.body;
  if (!USERS.includes(email) || email === req.user) return fail(res, 400, 'Choose another user');
  await Doc.updateOne({ _id: d._id }, { $addToSet: { sharedWith: email } });
  res.json({ ok: true });
}));

app.delete('/api/docs/:id/share/:email', wrap(async (req, res) => {
  const d = await load(req, res);
  if (!d) return;
  if (!isOwner(d, req.user)) return fail(res, 403, 'Only the owner can remove access');
  await Doc.updateOne({ _id: d._id }, { $pull: { sharedWith: req.params.email } });
  res.json({ ok: true });
}));

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) return fail(res, 400, 'Upload failed: file must be under 1 MB');
  console.error(err);
  fail(res, err.status || 500, 'Request failed');
});

if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => app.listen(process.env.PORT || 3000, () => console.log('Running')))
    .catch(e => { console.error(e.message); process.exit(1); });
}
module.exports = app;