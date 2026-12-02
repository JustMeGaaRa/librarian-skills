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

tidy only gives frontmatter to ordinary notes that lack it. It never adds frontmatter to, or edits, anything below. This is enforced by a `PreToolUse` hook (`hooks/tidy-guard.js`, declared in this skill's frontmatter), so a blocked write is final: do not try to work around it with Bash or another tool.

- **Folders** (any depth, case-insensitive): `.git`, `.github`, `.gitlab`, `.husky`, `.circleci`, `.claude`, `.claude-plugin`, `.codex`, `.agents`, `.agent`, `.cursor`, `.windsurf`, `.gemini`, `.copilot`, `.continue`, `.aider`, `.opencode`, `.kiro`, `.roo`, `.cline`, `.clinerules`, `.obsidian`, `.trash`, `.vscode`, `.idea`, `.devcontainer`, `.logseq`, `_memory-bank-project`, `agents`, `skills`, `commands`, `hooks`, `prompts`, `subagents`, `node_modules`, `venv`, `.venv`, `__pycache__`, `.cache`, `dist`, `build`, `out`, `target`, `vendor`.
- **Skill and agent files**: any `SKILL.*` (`SKILL.md`, `SKILL.txt`, any case), `*.agent.md`, `*.prompt.md`, `*.instructions.md`, `*.mdc`, and anything inside an `agents` or `skills` folder.
- **Project and tool docs**: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `CODEX.md`, `MEMORY.md`, `copilot-instructions.md`, `README.md`, `LICENSE.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORT.md`.
- **Anything git ignores**: every path matched by `.gitignore` (any level), `.git/info/exclude` or global excludes, checked with `git check-ignore`. Add a pattern to `.gitignore` to protect more.
- **File types**: everything that is not `.md` (including `*.bkp`, attachments, images, PDFs, diagrams).
- **Notes that already have frontmatter**: left as they are.

The only files tidy may write: a pure frontmatter prepend to an existing note without one (via Write, body unchanged), and the generated `INDEX.md`, `INDEX - <part>.md`, `_types.md`.

## 1. Scan (read-only)

Walk the scope, skipping everything in "Never touch" above. Classify:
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
