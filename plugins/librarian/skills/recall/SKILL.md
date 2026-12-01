---
name: recall
description: Answer "what do we know about X?" from the Obsidian vault by walking indexes or searching labels, and list pending actions. Use for questions about past notes, meetings, decisions, designs, or "what's pending on X". Mode can be named in the request - index (default), labels, pending.
---

# recall

Read-only. Read `${CLAUDE_PLUGIN_ROOT}/references/CONVENTIONS.md` for formats. Answer only from vault content; if nothing is found, say so.

## Modes

- **index** (default): read root `INDEX.md` → pick shelf(s) → read the shelf `INDEX.md` (and sub-indexes if split) → open the matching files and answer. Notes not yet in any index: also run a plain-text search for key terms.
- **labels**: grep the `labels:` frontmatter lines (and `type:`/`shelf:` if useful) for the question's key terms, open matches, answer. Do NOT open any `INDEX.md`. Notes with no frontmatter: fall back to plain-text search.
- **pending**: collect every open `- [ ]` line in the requested shelf (or whole vault), including old notes. Sort by due date; lines without one go last, marked "no due date". Show the source file for each line.

## Always

- Prefer the fewest files that answer fully; for multi-file questions, combine and say which fact came from which note.
- Attachments (PDF, PNG, drawio) can only be named, not read as facts, unless the owner asks you to open one.
- End every answer with:

```
Mode: <index|labels|pending>
Files used:
- <path>
```
