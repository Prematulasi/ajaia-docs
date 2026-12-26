# Architecture note
Browser (Quill) -> Express REST API -> MongoDB.

**Priorities:** a reliable edit, save, share loop over breadth.

- Content is stored as Quill Delta (JSON), which keeps formatting without saving raw HTML.
- One document record holds owner and `sharedWith`; the server checks access on every request.
- A version number rejects stale saves with 409, so collaborators cannot silently overwrite each other.
- Plain HTML and JS with no build step, to fit the timebox.

**Cuts:** real auth (the `x-user` header can be forged, so this is demo only), real-time sync, roles.