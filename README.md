# librarian

A Claude Code plugin with skills for keeping knowledge in an Obsidian vault.

## Skills

| Skill | What it does |
|---|---|
| `/librarian:capture` | Saves a session or transcript into the vault as labeled, indexed Markdown files |
| `/librarian:recall` | Answers questions from the vault and lists pending actions |
| `/librarian:tidy` | Brings the vault in line with its conventions and rebuilds indexes |

The vault formats are defined in [CONVENTIONS.md](plugins/librarian/references/CONVENTIONS.md), which is installed with the plugin.

## Install

The plugin is distributed through the `justmegaara` marketplace, which lives in a separate repository:

```shell
claude plugin marketplace add JustMeGaaRa/marketplace
claude plugin install librarian@justmegaara
```

## Marketplace entry

The marketplace references this repository as follows:

```json
{
  "name": "librarian",
  "source": {
    "source": "git-subdir",
    "url": "https://github.com/JustMeGaaRa/librarian-skills.git",
    "path": "plugins/librarian"
  },
  "description": "Capture, recall and tidy notes in an Obsidian vault",
  "category": "productivity"
}
```

## Layout

```
plugins/librarian/
  .claude-plugin/plugin.json        plugin manifest
  references/CONVENTIONS.md         vault formats the skills follow
  skills/<name>/SKILL.md            one folder per skill
```

## Development

Load the plugin from your working copy for one session:

```shell
claude --plugin-dir ./plugins/librarian
```

Validate before committing:

```shell
claude plugin validate ./plugins/librarian
```

For each release, bump `version` in `plugins/librarian/.claude-plugin/plugin.json`. Installed copies stay on the old version until it changes.
