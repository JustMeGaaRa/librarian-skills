---
name: tidy
description: Bring the Obsidian vault in sync with its conventions. Adopts existing notes that have no frontmatter (proposes shelf, type, labels, then applies on approval), rebuilds and splits indexes, reports drift and near-duplicate shelves/types. Use when the user says "tidy", "adopt my notes", "sync the vault", "reindex", or /tidy.
---

# tidy

One job: make the vault match the conventions. Existing notes with no frontmatter are just the "out of sync" case, so adopting them and fixing drift are the same procedure. Read `${CLAUDE_PLUGIN_ROOT}/references/CONVENTIONS.md` first. Work on a git branch (`git branch --show-current`; if on `main`, ask to switch to `memory-bank-trial`). Optional scope argument: a folder to tidy, else the whole vault.

## 1. Scan (read-only)

Walk the scope, ignoring `.obsidian`, `.claude`, `.git`, `_memory-bank-project`, `*.bkp`. Classify:
- **unshelved**: `.md` notes without frontmatter (existing notes)
- **missing from index**: notes with frontmatter not linked from their folder's `INDEX.md`
- **dangling**: index links to files that don't exist
- **invalid**: frontmatter with wrong keys or not 3–5 labels
- **oversized**: an index with more than 25 entries
- **near-duplicates**: shelves or types with similar names
- **bootstrap gaps**: missing root `INDEX.md`, `_types.md`, `inbox/INDEX.md`

## 2. Propose (nothing written yet)

For each unshelved note, read it and propose: shelf (an existing project folder; flag if unclear), type, status, date, 3–5 labels, one-line summary. Show one table, grouped by shelf, and the drift findings. Process one shelf at a time if the vault is large. Wait for the owner's corrections or approval.

## 3. Apply (after approval)

- Adoption: **prepend** the frontmatter block only; the note body is never touched (check the diff shows zero deleted lines).
- Create or update shelf `INDEX.md` files, root `INDEX.md`, `_types.md`, `inbox/INDEX.md` using the formats in `${CLAUDE_PLUGIN_ROOT}/references/CONVENTIONS.md`. Attachments get attachment lines. Count open `- [ ]` lines per note.
- Unambiguous fixes only: add a missing index line, remove a dangling entry.
- Index over 25 entries: split into sub-indexes, parent keeps one summary line each.
- If an index line was hand-edited by the owner, **ask** before changing it.
- Near-duplicate shelves/types: report and propose a merge; never merge without a yes.

## 4. Verify and report

Re-scan: expect no missing/dangling/invalid and no unshelved notes in scope. Run `git diff --numstat` and confirm existing notes show 0 deleted lines. Report what changed, what is awaiting decisions, and remind the owner nothing is committed (revert with `git restore`/`git switch main`). Do not commit unless asked.
