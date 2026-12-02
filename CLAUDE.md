# CLAUDE.md

## Git guidelines

- Always use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): `<type>(<optional scope>): <description>`.
  - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
  - Mark breaking changes with `!` before the colon or a `BREAKING CHANGE:` footer.
- Always use [Conventional Branch](https://conventionalbranch.org/) names: `<type>/<description>`.
  - Types: `feat`, `fix`, `hotfix`, `release`, `chore`.
  - Descriptions use lowercase letters, digits and hyphens; dots only in version numbers.
- Create the branch before committing a change. Do not commit directly to `main`.

## Versioning

- Follow [Semantic Versioning](https://semver.org/). The plugin version lives in `plugins/librarian/.claude-plugin/plugin.json` and is what lets installed plugins auto-update, so bump it in every PR that changes plugin behavior (skills, hooks, references).
- The project is **pre-release (0.y.z)**: bump only minor (new or changed behavior) and patch (fixes, docs, wording). Never bump the major version.
- Only after the owner makes the first release and explicitly sets the version to `1.x.y` may major bumps (breaking changes) be tracked.
