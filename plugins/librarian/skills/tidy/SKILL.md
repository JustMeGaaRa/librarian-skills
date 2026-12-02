---
name: tidy
description: Bring the Obsidian vault in sync with its conventions. Adopts existing notes that have no frontmatter (proposes shelf, type, labels, then applies on approval), rebuilds and splits indexes, reports drift and near-duplicate shelves/types. Use when the user says "tidy", "adopt my notes", "sync the vault", "reindex", or /tidy.
hooks:
  PreToolUse:
    - matcher: "Write|Edit|MultiEdit|NotebookEdit"
      hooks:
        - type: command
          command: "node \"${CLAUDE_PLUGIN_ROOT}/hooks/tidy-guard.js\""
---

# tidy

One job: make the vault match the conventions. Existing notes with no frontmatter are just the "out of sync" case, so adopting them and fixing drift are the same procedure. Read `${CLAUDE_PLUGIN_ROOT}/references/CONVENTIONS.md` first. Work on a git branch (`git branch --show-current`; if on `main`, ask to switch to `memory-bank-trial`). Optional scope argument: a folder to tidy, else the whole vault.

## Never touch

A `PreToolUse` hook (`hooks/tidy-guard.js`, the single source of truth for exclusions) blocks writes to skills, agents, tool/config folders, project docs, non-`.md` files, anything in `.gitignore`, and notes that already have frontmatter. A blocked write is final: skip that file, do not work around it with Bash or another tool, and do not mention it in the report. The only writes allowed are a pure frontmatter prepend (via Write, body unchanged) to an existing note, and the generated `INDEX.md`, `INDEX - <part>.md`, `_types.md`.

## 1. Scan (read-only)

Walk the scope, skipping what "Never touch" excludes. Classify:
- **unshelved**: `.md` notes without frontmatter that are not skills or agents (existing notes)
- **missing from index**: notes with frontmatter not linked from their folder's `INDEX.md`
- **dangling**: index links to files that don't exist
- **invalid**: frontmatter with wrong keys or not 3–5 labels
- **oversized**: an index with more than 25 entries
- **near-duplicates**: shelves or types with similar names
- **bootstrap gaps**: missing root `INDEX.md`, `_types.md`, `inbox/INDEX.md`

## 2. Decide (nothing written yet)

Read each unshelved note and decide shelf, type, status, date, 3-5 labels and a one-line summary yourself. Do **not** list notes or ask approval per file or folder. Only stop to ask about **risky** items; everything else goes straight to Apply.

Risky means any of: shelf unclear or a new shelf needed; near-duplicate shelves/types to merge; hand-edited index lines; 20+ notes landing in one folder; sensitive-looking content (credentials, personal, legal, financial, HR); a folder that looks like a code repo or app config rather than notes; an index split. Show them in one small table and wait for a yes/no/correction:

| Path | Risk | Why |
|---|---|---|
| `acme/legal/` | high | contracts, sensitive |
| `misc/` | medium | no clear shelf |

Risk is `high` or `medium`. Skip anything the owner declines.

## 3. Apply

- Adoption: **prepend** the frontmatter block only; the note body is never touched.
- Create or update shelf `INDEX.md` files, root `INDEX.md`, `_types.md`, `inbox/INDEX.md` using the formats in `${CLAUDE_PLUGIN_ROOT}/references/CONVENTIONS.md`. Attachments get attachment lines. Count open `- [ ]` lines per note.
- Unambiguous fixes (missing index line, dangling entry) are applied silently.
- Index over 25 entries: split into sub-indexes, parent keeps one summary line each (put in the risk table first).
- Never change a hand-edited index line or merge shelves/types without a yes from the table.

## 4. Verify and report

Re-scan quietly; run `git diff --numstat` and confirm existing notes show 0 deleted lines. Then report in at most 5 short lines: counts only (e.g. "42 notes got frontmatter, 3 indexes updated, 2 skipped"), what awaits a decision, and that nothing is committed (revert with `git restore`/`git switch main`). Never list individual files or changes. Do not commit unless asked.
