# Vault Conventions

Single source of truth for the librarian skills (`capture`, `recall`, `tidy`).

Model: a library. Files are the truth; indexes are derived catalogue pages and can always be rebuilt from file frontmatter.

## Frontmatter (exactly these keys)

```yaml
---
type: meeting-note        # see Types
shelf: website            # shelf = project/topic folder name
status: active            # free text: active, done, draft, archived, open ...
source: "[[2026-01-15 - Planning Session]]"   # origin note/session; "original" if the note itself is the origin
date: 2026-01-15          # YYYY-MM-DD, the note's own date (from name/content), else file date
labels: [planning, roadmap, website]   # 3-5 free-text labels, most important first
---
```

## Types (free list, extend in `_types.md`)

| Type | Form | Lifecycle |
|---|---|---|
| meeting-note | one dated file per meeting | event record |
| decision | entry in the shelf's decision log | append-only |
| open-question / assumption | checklist in one living file per shelf | owner ticks |
| asr (architecturally significant requirement) | living file per shelf | grows |
| design | living or dated file | refined |
| reference | guides, runbooks, SLAs, how-tos | living |
| plan / roadmap / task-list | living file | grows |
| (action) | a checkbox line, never its own file | open until done |

Rule: continuing types get ONE living file per shelf (extend it); event types get one dated file each.

## Actions

Exactly once, as a line in the note where they arose:
`- [ ] <text> (due: YYYY-MM-DD)`
Existing checkbox lines in old notes are left as they are (reported as "no due date" if absent). Never copy an action into another file.

## Shelves and indexes

- Shelf = an existing project folder (e.g. `acme/website`, `personal/mentorship`) or a new one the owner approved. Loose top-level notes belong to their folder's shelf.
- Each shelf folder has `INDEX.md`. The vault root has `INDEX.md` (one line per shelf) and `_types.md`.
- `inbox/` is the shelf for pieces that fit nowhere.
- Shelf index line: `- [[file-stem]] — <one-line summary> · <type> · <status> · <date> · <N> open actions`
- Attachment line (PDF, PNG, drawio, mermaid, plantuml, html; not edited, no labels): `- [[file name.ext]] — attachment`
- Root index line: `- [[folder/INDEX|shelf-name]] — <one-line description> · <N> files`
- Split rule: when an index passes 25 entries, split into sub-indexes (`INDEX - <part>.md`); the parent keeps one summary line per sub-index.
- Ignore always: `.obsidian/`, `.claude/`, `.git/`, and anything else the owner asks to exclude.

## Hard rules

1. Never rewrite a note body. Only prepend frontmatter, append, or edit one targeted section.
2. Preserve owner edits: ticked boxes, hand-edited index lines. Ask before changing an index line a person edited.
3. `capture` creates new folders/subfolders for its own automatic notes without asking; `tidy` asks before creating shelves or moving hand-written notes. A near-duplicate name (`My Website` vs `my-website`) maps to the existing shelf.
4. Never delete notes. Never touch `.obsidian/`.
5. Prefer small appends over whole-file rewrites (safer for synced folders).
6. Never edit skill or agent definition files (`SKILL.*` in any case, anything in `agents`/`skills` folders) or tool/config folders. `tidy` enforces the full exclusion list with a hook (see `skills/tidy/SKILL.md`, "Never touch").
