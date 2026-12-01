# CLAUDE.md

## Git guidelines

- Always use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): `<type>(<optional scope>): <description>`.
  - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
  - Mark breaking changes with `!` before the colon or a `BREAKING CHANGE:` footer.
- Always use [Conventional Branch](https://conventionalbranch.org/) names: `<type>/<description>`.
  - Types: `feat`, `fix`, `hotfix`, `release`, `chore`.
  - Descriptions use lowercase letters, digits and hyphens; dots only in version numbers.
- Create the branch before committing a change. Do not commit directly to `main`.
