#!/usr/bin/env node
// PreToolUse guard for the `tidy` skill. Deterministic: blocks any write that is not
// (a) a pure frontmatter prepend to an existing, frontmatter-less, non-skill/agent .md note, or
// (b) an edit of a generated index file (INDEX.md, "INDEX - <part>.md", _types.md).
// Exit 2 = block (message goes back to Claude). Exit 0 = allow.
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

// Any path segment equal to one of these (case-insensitive) is off limits.
const EXCLUDED_DIRS = new Set([
  // VCS / hosting
  ".git", ".github", ".gitlab", ".gitea", ".hg", ".svn", ".husky", ".circleci",
  // AI tooling
  ".claude", ".claude-plugin", ".codex", ".agents", ".agent", ".cursor", ".windsurf",
  ".gemini", ".copilot", ".continue", ".aider", ".opencode", ".kiro", ".roo", ".cline",
  ".clinerules", ".trae", ".augment", ".amazonq", ".junie", ".goose", ".zed", ".mcp",
  // skills / agents / commands live here
  "agents", "skills", "commands", "hooks", "prompts", "subagents",
  // editors / vault internals
  ".obsidian", ".trash", ".vscode", ".idea", ".vs", ".devcontainer", ".logseq",
  "_memory-bank-project",
  // dependencies / build output / caches
  "node_modules", "venv", ".venv", "__pycache__", ".cache", ".next", ".nuxt", "dist", "build", "out", "target", "vendor",
]);

// Basenames (case-insensitive) that are never notes.
const EXCLUDED_FILES = new Set([
  "agents.md", "claude.md", "gemini.md", "codex.md", "memory.md", "copilot-instructions.md",
  "readme.md", "license.md", "changelog.md", "contributing.md", "code_of_conduct.md",
  "security.md", "support.md", "codeowners", ".cursorrules", ".windsurfrules",
]);

const EXCLUDED_FILE_PATTERNS = [
  /^skill\.[^.]+$/i,   // SKILL.md, SKILL.txt, skill.yaml ... any case
  /\.bkp$/i,
  /\.mdc$/i,           // Cursor rules
  /\.agent\.md$/i,     // Copilot custom agents
  /\.prompt\.md$/i,    // Copilot prompt files
  /\.instructions\.md$/i,
];

// Anything git ignores (.gitignore at any level, .git/info/exclude, global excludes) is off limits.
// --no-index also covers files that are tracked but match a pattern. Skipped silently when the
// folder is not a git repo (git exits 128), so the fixed lists below remain the baseline.
function gitIgnored(file, cwd) {
  const r = spawnSync("git", ["check-ignore", "-q", "--no-index", "--", file], { cwd, stdio: "ignore" });
  return r.status === 0;
}

const INDEX_FILE = /^(index( - .+)?|_types)\.md$/i;

function deny(reason) {
  process.stderr.write(`tidy-guard: blocked. ${reason}\n`);
  process.exit(2);
}

let raw = "";
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  let input;
  try { input = JSON.parse(raw); } catch { deny("could not parse hook input."); }

  const tool = input.tool_name;
  const ti = input.tool_input || {};
  const target = ti.file_path || ti.notebook_path;
  if (!target) deny(`no file path in ${tool} call.`);

  const resolved = path.resolve(input.cwd || process.cwd(), target);
  // Judge folders relative to the session's working folder (the vault), so an excluded
  // name above the vault (e.g. ~/build/vault) does not block everything.
  const rel = path.relative(input.cwd || process.cwd(), resolved);
  const segments = (rel.startsWith("..") || path.isAbsolute(rel) ? resolved : rel)
    .split(/[\\/]+/).slice(0, -1);
  const base = path.basename(resolved);
  const lower = base.toLowerCase();

  const badDir = segments.find((s) => EXCLUDED_DIRS.has(s.toLowerCase()));
  if (badDir) deny(`${resolved} is inside excluded folder "${badDir}".`);
  if (EXCLUDED_FILES.has(lower) || EXCLUDED_FILE_PATTERNS.some((r) => r.test(base)))
    deny(`${base} is an excluded file (skill, agent, config, or project doc).`);
  if (gitIgnored(resolved, input.cwd || process.cwd())) deny(`${base} is ignored by .gitignore.`);
  if (path.extname(lower) !== ".md") deny(`${base} is not a Markdown file.`);

  // Generated index files: tidy may create and update them.
  if (INDEX_FILE.test(base)) process.exit(0);

  // Ordinary notes: only a pure prepend of frontmatter to a note that has none.
  if (!fs.existsSync(resolved)) deny(`${base} does not exist; tidy never creates notes.`);
  const original = fs.readFileSync(resolved, "utf8");
  if (/^﻿?---\r?\n/.test(original)) deny(`${base} already has frontmatter.`);
  if (tool !== "Write") deny(`${tool} cannot be used on notes; use Write to prepend frontmatter only.`);
  const next = ti.content ?? "";
  if (!next.endsWith(original) || next.length === original.length)
    deny(`${base}: new content must be the original body unchanged, with a frontmatter block prepended.`);
  const added = next.slice(0, next.length - original.length);
  if (!/^---\r?\n[\s\S]*\r?\n---\r?\n+$/.test(added))
    deny(`${base}: the prepended text must be a single frontmatter block.`);
  process.exit(0);
});
