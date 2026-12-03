---
name: capture
description: Save a Claude session (or a transcript file) into the Obsidian vault as terse, typed, organized Markdown notes. Use when the user says "save this", "capture this", "file this", or /capture.
hooks:
  PreToolUse:
    - matcher: "Write|Edit|NotebookEdit"
      hooks:
        - type: command
          command: node "${CLAUDE_PLUGIN_ROOT}/hooks/protect-guard.js"
---

# capture

Turn a session (or a transcript file path given in the request) into a few terse, useful notes, filed where a person would look for them.

## Frontmatter

Every new note starts with exactly these keys:

```yaml
---
type: meeting-note       # meeting-note, decision, design, reference, plan, open-question, asr ...
status: active           # active, done, draft, open ...
source: "[[2026-01-15 - Planning]]"   # the session/transcript it came from
date: 2026-01-15         # YYYY-MM-DD, the note's own date
labels: [planning, roadmap, website]  # 3-5, most important first
---
```

## Procedure

1. **Worth keeping?** Chit-chat or nothing durable: write nothing, say so.
2. **Distill.** Keep decisions, facts, designs, open questions, actions. Drop chatter and repetition. Short sentences, bullets over prose.
3. **Split** into pieces by type. E.g. a meeting becomes a dated note, action lines inside it, and decision entries.
4. **Place.** Look at the vault's folders to learn its structure. Group by context (client, project, person), not by type; add type subfolders only once a folder holds more than ~5-7 files. Reuse existing folders and match their naming. Create missing folders without asking. Use `inbox/` only when nothing fits.
5. **Don't duplicate.** Extend the living file for a continuing type (one per context); event types get one dated file. If the session was already saved (same `source`), add nothing.
6. **Actions:** `- [ ] <text> (due: YYYY-MM-DD)`, once, in the note where they arose.
7. **Never** edit hand-written notes (no frontmatter, or `source: original`), delete notes, or undo owner edits. Add a new note beside them and link to it. Skip `.obsidian/`, `.claude/`, `.git/` and skill/agent definition files.

## Asking

Almost never. Pick the best-fit folder. Ask only if two or more places are equally plausible: one short batched message, then carry on.

## Final message

At most 5 short lines, counts only (e.g. "Saved 6 notes under `acme/website/`, extended 2, 1 to inbox"), plus any open question.
