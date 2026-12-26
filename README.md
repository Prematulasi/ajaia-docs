# Ajaia Docs
A lightweight collaborative document editor: Express, MongoDB, Quill.

## Run locally
Needs Node 20.9+ and a MongoDB URI (a free Atlas cluster works).

    npm install
    cp .env.example .env    # set MONGODB_URI
    npm run dev             # http://localhost:3000
    npm test

## Deploy (Render)
New Web Service from the repo. Build: `npm install`. Start: `npm start`.
Set `MONGODB_URI`. In Atlas, allow Render's outbound IP addresses under Network Access.

## Review sharing
Seeded users, no passwords: alice@demo.com, bob@demo.com, carol@demo.com.
As Alice, create a document and share it with Bob. Switch to Bob: it is under "Shared with me".

## Supported uploads
`.txt`, `.md` and `.docx`, up to 1 MB. Markdown import handles H1-H3, lists, bold and italic. `.docx` import keeps the editor's supported formats; images and tables are not preserved.

## Export
Markdown download (underline becomes `<u>`), and PDF through the browser's print dialog.

## Status
Working (by design; verify on the live build): create, rename, rich text, autosave, import, export, sharing and removing access.
Incomplete: real authentication (users are mocked), live co-editing, roles.
Next 2-4 hours: password login, API integration tests, version history.