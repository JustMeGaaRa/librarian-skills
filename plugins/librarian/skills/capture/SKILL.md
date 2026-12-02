---
name: capture
description: Save a Claude session (or a transcript file) into the Obsidian vault as typed, labeled, shelved Markdown files with indexes updated. Use when the user says "save this", "capture this", "file this", or /capture.
---

# capture

Turn a session into well-organized vault files. Input: the live conversation, or a transcript file path given in the request. Read `${CLAUDE_PLUGIN_ROOT}/references/CONVENTIONS.md` first and follow it exactly.

## Procedure

1. **Worth keeping?** If the session is chit-chat or has nothing durable, write nothing and say so.
2. **Read the library:** root `INDEX.md`, then the relevant shelf `INDEX.md`. If no `INDEX.md` exists yet, tell the owner to run `tidy` first (it adopts existing notes) and stop.
3. **Split into pieces** and classify each by type and shelf (fan-out). Examples: meeting transcript → dated meeting note + action lines inside it + decision-log entries; architecture brainstorm → design note + open-questions checklist + ASRs.
4. **Check for existing files** before creating: if a living file for that type and shelf exists, extend it (append or edit one section). If the session was already saved (same `source`, same text), add nothing: no duplicate files, no duplicate action lines.
5. **Write** each piece with valid frontmatter (3–5 labels, `source` linking the origin). Actions: `- [ ] <text> (due: YYYY-MM-DD)` once, in the source note.
6. **Place it properly.** Captured notes are automatic, so file each under the right path (shelf folder and subfolders, e.g. `acme/website/meetings/`). Create missing folders and subfolders and their `INDEX.md` without asking; near-duplicate names map silently to the existing shelf. Use `inbox/` only when no sensible path exists.
7. **Hand-written notes are the only risk.** Notes the owner wrote and organized themselves (no frontmatter, or `source: original`) and index lines they edited are never changed silently. If a piece belongs in one, create a new captured note beside it instead and link to it; only if extending the hand-written note is clearly the better result, ask first (see the table below). Notes created by capture (`source` points to a session) are freely extended.
8. **Update indexes:** the affected shelf index line(s) (open-action count included); root index when a shelf was added. If an index passes 25 entries, split it per the conventions.
9. **Never** rewrite existing content or undo owner edits (ticked boxes, edited index lines).

## Output rules

Be terse. Do not list files, pieces or changes. Ask only about risky items, in one small table, then continue:

| Path | Risk | Why |
|---|---|---|
| `acme/website/roadmap.md` | medium | hand-written, would append |

## Final message

At most 5 short lines, counts only (e.g. "Saved 6 notes under `acme/website/`, extended 2, 1 to inbox"), plus anything awaiting a decision. Nothing else.
