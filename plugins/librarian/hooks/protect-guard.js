#!/usr/bin/env node
// PreToolUse guard for the librarian skills. Deterministic: blocks writes and edits to
// system, tooling and external files (VCS, AI tooling, editor/vault internals, build output,
// project docs, anything git-ignored). Everything else is allowed.
// Exit 2 = block (message goes back to Claude). Exit 0 = allow.
const fs = require("fs");
const path = require("path");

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

// Anything matched by a .gitignore in the vault root is off limits. Plain file read and glob
// match, no git needed. Supports comments, !negation, leading / (anchored), trailing / (dirs),
// *, ? and **. Later rules win, as in git.
function globToRegex(pattern) {
  let anchored = pattern.startsWith("/") || pattern.slice(0, -1).includes("/");
  let p = pattern.replace(/^\//, "");
  let re = "";
  for (let i = 0; i < p.length; i++) {
    const c = p[i];
    if (c === "*" && p[i + 1] === "*") {
      i++;
      if (p[i + 1] === "/") { i++; re += "(?:.*/)?"; } else re += ".*";
    } else if (c === "*") re += "[^/]*";
    else if (c === "?") re += "[^/]";
    else re += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  // Unanchored patterns match at any depth; a match also covers everything beneath it.
  return new RegExp(`^${anchored ? "" : "(?:.*/)?"}${re}(?:/.*)?$`, "i");
}

function gitIgnored(file, root) {
  let text;
  try { text = fs.readFileSync(path.join(root, ".gitignore"), "utf8"); } catch { return false; }
  const rel = path.relative(root, file).split(path.sep).join("/");
  if (!rel || rel.startsWith("..")) return false;
  let ignored = false;
  for (let line of text.split(/\r?\n/)) {
    line = line.trim();
    if (!line || line.startsWith("#")) continue;
    const negate = line.startsWith("!");
    if (negate) line = line.slice(1);
    const dirOnly = line.endsWith("/");
    if (dirOnly) line = line.slice(0, -1);
    if (!line) continue;
    // A dir-only rule applies to the parent folders, never to the file itself.
    const subject = dirOnly ? rel.split("/").slice(0, -1).join("/") : rel;
    if (subject && globToRegex(line).test(subject)) ignored = !negate;
  }
  return ignored;
}

function deny(reason) {
  process.stderr.write(`protect-guard: blocked. ${reason}\n`);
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
  process.exit(0);
});
