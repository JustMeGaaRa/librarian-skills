---
name: recall
description: Answer "what do we know about X?" from the Obsidian vault by searching labels and text, and list pending actions. Use for questions about past notes, meetings, decisions, designs, or "what's pending on X". Mode can be named in the request - search (default), pending.
---

# recall

Read-only. Read `${CLAUDE_PLUGIN_ROOT}/references/CONVENTIONS.md` for formats. Answer only from vault content; if nothing is found, say so.

## Modes

- **search** (default): grep the `labels:` and `type:` frontmatter lines for the question's key terms, then plain-text search for the same terms (covers notes without frontmatter). Open the matches and answer.
- **pending**: collect every open `- [ ]` line in the requested folder (or whole vault), including old notes. Sort by due date; lines without one go last, marked "no due date". Show the source file for each line.

## Always

- Prefer the fewest files that answer fully; for multi-file questions, combine and say which fact came from which note.
- Attachments (PDF, PNG, drawio) can only be named, not read as facts, unless the owner asks you to open one.
- End every answer with:

```
Mode: <search|pending>
Files used:
- <path>
```
