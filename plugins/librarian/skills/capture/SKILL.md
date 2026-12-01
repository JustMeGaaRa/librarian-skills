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
6. **New category?** Propose it (name, why, which pieces) and stop for the owner's answer; map near-duplicates to the existing shelf. Create only after a yes, then add the root index line.
7. **No-fit pieces** go to `inbox/` and are listed at the end.
8. **Update indexes:** the affected shelf index line(s) (open-action count included); root index only if a shelf was added. Respect the 25-entry split rule by suggesting `tidy` if exceeded.
9. **Never** rewrite existing content or undo owner edits (ticked boxes, edited index lines).

## Final message

List: files created, files extended, inbox items, proposals awaiting a yes, anything skipped and why.
