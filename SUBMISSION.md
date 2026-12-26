# Ajaia Docs: Submission

**Candidate:** Prema Tulasi Dadi

## Links
- **Live app:** https://ajaia-docs-p4nu.onrender.com
- **Source code:** https://github.com/Prematulasi/ajaia-docs
- **Walkthrough video:** https://drive.google.com/file/d/1iSqhUtjMCQfhWvt7fOKZCFP4X8t_2KU_/view?usp=sharing

## Test accounts (no password)
- alice@demo.com
- bob@demo.com
- carol@demo.com

**To review sharing:** sign in as Alice, create a document and share it with Bob. Switch to Bob and open it under "Shared with me".

## What's included
- Source: `server.js`, `lib.js`, `public/`, `test/`, `package.json`
- `README.md`: setup, run and deployment instructions
- `ARCHITECTURE.md`: priorities and tradeoffs
- `AI_WORKFLOW.md`: how AI was used and verified
- `SUBMISSION.md` and `video.txt`

## Stack
Plain HTML and JavaScript, Quill, Node.js, Express, MongoDB

## What works
- Create, rename, edit, save and reopen documents, with autosave
- Bold, italic, underline, headings and lists
- Import `.txt`, `.md` and `.docx` files (up to 1 MB)
- Share documents, remove access, and see owned and shared documents separately
- Markdown export and PDF export through the print dialog
- Server-side access checks and rejection of stale saves
- Automated tests for access rules, Markdown import and Markdown export (`npm test`)

