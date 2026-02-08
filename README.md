# repo-health-autofix

`repo-health-autofix` is a small CLI that checks whether a repository has baseline GitHub health files and can create missing ones.

## What it checks

- `README.md`
- `LICENSE` (MIT template)
- `CONTRIBUTING.md`
- `.github/CODEOWNERS`
- `.github/ISSUE_TEMPLATE/bug_report.yml`
- `.github/ISSUE_TEMPLATE/feature_request.yml`
- `.github/ISSUE_TEMPLATE/config.yml`

## Install

```bash
npm i -D repo-health-autofix
```

or run directly:

```bash
npx --yes repo-health-autofix@latest --check
```

## Usage

```bash
repo-health-autofix --check
repo-health-autofix --write
repo-health-autofix --write --owner your-org --contact-email maintainer@example.com
```

Options:

- `--check`: check mode (default, exits with code `1` if files are missing)
- `--write`: create missing files from templates
- `--root <dir>`: target repository root
- `--owner <owner>`: owner or team for `CODEOWNERS`
- `--repo <name>`: repository name used in README template
- `--license-holder <name>`: MIT license holder
- `--contact-email <mail>`: email for security contact link

## GitHub Actions automation

An example workflow is in `examples/repo-health-autofix.yml`.

Copy it to `.github/workflows/repo-health-autofix.yml` in a target repository and adjust:

1. `--contact-email`
2. schedule cron
3. labels / branch naming for PRs

Then the workflow will:

1. run weekly or manually
2. generate missing files
3. open an automated PR with changes

## How it works

1. CLI scans a fixed list of required files.
2. In `--check` mode it only reports missing paths and exits with code `1` when something is missing.
3. In `--write` mode it creates only missing files from built-in templates (existing files are never overwritten).
4. GitHub Actions workflow runs the CLI on schedule and opens PRs only when changes exist.

## Local development

```bash
npm install
npm run build
node dist/cli.js --check
```

## License

MIT
