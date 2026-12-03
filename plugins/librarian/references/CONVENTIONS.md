# Vault Conventions

Single source of truth for the librarian skills (`capture`, `recall`, `tidy`).

Model: a library. Notes are grouped by context (client, project, person) in folders; frontmatter makes them searchable. No index files.

## Frontmatter (exactly these keys)

```yaml
---
type: meeting-note        # see Types
status: active            # free text: active, done, draft, archived, open ...
source: "[[2026-01-15 - Planning Session]]"   # origin note/session; "original" if the note itself is the origin
date: 2026-01-15          # YYYY-MM-DD, the note's own date (from name/content), else file date
labels: [planning, roadmap, website]   # 3-5 free-text labels, most important first
---
```

## Types (free list, extend as needed)

| Type | Form | Lifecycle |
|---|---|---|
| meeting-note | one dated file per meeting | event record |
| decision | entry in the context's decision log | append-only |
| open-question / assumption | checklist in one living file per context | owner ticks |
| asr (architecturally significant requirement) | living file per context | grows |
| design | living or dated file | refined |
| reference | guides, runbooks, SLAs, how-tos | living |
| plan / roadmap / task-list | living file | grows |
| (action) | a checkbox line, never its own file | open until done |

Rule: continuing types get ONE living file per context (extend it); event types get one dated file each.

## Actions

Exactly once, as a line in the note where they arose:
`- [ ] <text> (due: YYYY-MM-DD)`
Existing checkbox lines in old notes are left as they are (reported as "no due date" if absent). Never copy an action into another file.

## Folders

- Group by context at the folder level; type is a property, not a folder. Add type subfolders only once a folder holds more than ~5-7 files.
- `inbox/` is for notes that fit nowhere.
- A near-duplicate folder name (`My Website` vs `my-website`) maps to the existing folder.
- Ignore always: `.obsidian/`, `.claude/`, `.git/`, and anything else the owner asks to exclude.

## Hard rules

1. Never rewrite a note body. Only prepend frontmatter, append, or edit one targeted section.
2. Preserve owner edits, such as ticked boxes.
3. Prefer small appends over whole-file rewrites (safer for synced folders).
4. Never delete notes. Never touch `.obsidian/`.
5. Never edit skill or agent definition files (`SKILL.*` in any case, anything in `agents`/`skills` folders) or tool/config folders. `capture` and `tidy` enforce the full exclusion list with a hook (`hooks/protect-guard.js`).
