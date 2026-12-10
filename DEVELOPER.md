# Developer Guide

This guide explains how to set up, modify, and validate `ivlabs-create`.

## Prerequisites

- Node.js 18 or newer
- `pnpm` or `npm`
- Python 3.10 or newer for testing Python backends
- Poetry or pip/pip3 for dependency-install testing
- Git

## Local Setup

Clone the repository and install its CLI dependency:

```bash
git clone https://github.com/interactive-video-labs/ivlabs-create.git
cd ivlabs-create
pnpm install
```

Run the CLI from the repository:

```bash
pnpm run ivlabs-create
```

Or invoke the executable directly:

```bash
node ./bin/ivlabs-create.js
```

## Source Map

| Path | Responsibility |
| --- | --- |
| `bin/ivlabs-create.js` | Executable entry point |
| `src/index.js` | Argument parsing, prompts, and CLI workflow |
| `src/config.js` | Supported choices and package mappings |
| `src/scaffold.js` | Template copying and manifest generation |
| `src/install.js` | Frontend and backend dependency installation |
| `src/exec.js` | Cross-platform process execution |
| `templates/base/` | Files shared by every generated project |
| `templates/frontend/` | Framework and language source templates |
| `templates/backend/` | FastAPI and Flask source templates |

## How Scaffolding Works

1. `bin/ivlabs-create.js` passes process arguments to `runCli()`.
2. `src/index.js` resolves CLI flags and interactive answers.
3. `src/scaffold.js` copies shared base files into the target directory.
4. The selected frontend template is copied into `frontend/`.
5. `frontend/package.json` is generated from the framework and language choices.
6. When a backend is selected, its template is copied into `backend/`.
7. `backend/pyproject.toml` is generated from the centralized backend package list.
8. Unless `--skip-install` is set, `src/install.js` attempts dependency installation.

Keep supported framework names, package mappings, and CLI choices centralized in `src/config.js`. Avoid duplicating package lists or framework enums across modules and templates.

## Making Changes

Before editing:

1. Identify every CLI, scaffold, template, and manifest surface affected by the change.
2. Preserve existing flag names and generated directory layout unless a breaking change is intentional.
3. Reuse template placeholders and package mappings rather than introducing parallel configuration.
4. Test both interactive behavior and at least one fully flag-driven command.

### Adding a Frontend

To add a frontend choice:

1. Add the choice to `FRONTEND_CHOICES` in `src/config.js`.
2. Add an optional framework wrapper to `WRAPPER_PACKAGES`.
3. Add `templates/frontend/<framework>/ts/` and `templates/frontend/<framework>/js/` when framework-specific templates are available.
4. Ensure `src/scaffold.js` has a fallback or clearly handle missing language/template combinations.
5. Update CLI help and README documentation.

### Adding a Backend

To add a backend choice:

1. Add the choice to `BACKEND_CHOICES`.
2. Add its package list to `BACKEND_PACKAGES`.
3. Add a template directory under `templates/backend/<backend>/`.
4. Confirm `src/scaffold.js` and `src/install.js` handle it consistently.
5. Update CLI help and README documentation.

## Validation

Validate the package build:

```bash
pnpm build
```

The build command creates `dist/` with the CLI, runtime source, templates, and package metadata. It adds the package banner to the distributed JavaScript files and checks their syntax. The npm package executable points to `dist/bin/ivlabs-create.js`.

Run the automated test suite:

```bash
pnpm test
```

The Vitest suite currently verifies React + FastAPI project scaffolding and generated manifests.

Run the following additional smoke tests before submitting broader CLI or template changes.

### 1. CLI surface

```bash
node ./bin/ivlabs-create.js --help
node ./bin/ivlabs-create.js --version
```

### 2. Scaffold each frontend family

Use `--skip-install` to test file generation without modifying dependencies:

```bash
node ./bin/ivlabs-create.js smoke-react --frontend react --lang ts --backend none --pm pnpm --skip-install
node ./bin/ivlabs-create.js smoke-vue --frontend vue --lang js --backend none --pm npm --skip-install
node ./bin/ivlabs-create.js smoke-angular --frontend angular --lang ts --backend none --pm pnpm --skip-install
node ./bin/ivlabs-create.js smoke-svelte --frontend svelte --lang js --backend none --pm npm --skip-install
node ./bin/ivlabs-create.js smoke-vanilla --frontend vanilla --lang ts --backend none --pm pnpm --skip-install
```

For each generated project, inspect:

- `.env.example`
- `lesson.cues.json`
- `frontend/package.json`
- The copied framework source
- No `backend/` directory when `--backend none` is used

### 3. Scaffold both backend modes

```bash
node ./bin/ivlabs-create.js smoke-fastapi --frontend vanilla --lang ts --backend fastapi --skip-install
node ./bin/ivlabs-create.js smoke-flask --frontend vanilla --lang ts --backend flask --skip-install
```

Verify that `backend/pyproject.toml` contains the expected Python version and package names, and that no backend is created for `none`.

### 4. Test dependency installation only when tools are available

Run one project with an available Node package manager and one with a Python backend tool:

```bash
node ./bin/ivlabs-create.js install-react --frontend react --lang ts --backend fastapi --pm pnpm
```

Check that Node dependencies are installed within `frontend/` and that Poetry or pip receives the backend directory.

### 5. Clean up smoke-test directories

Remove only the named generated directories after verification:

```powershell
Remove-Item -Recurse -Force .\smoke-react, .\smoke-vue, .\smoke-angular, .\smoke-svelte, .\smoke-vanilla, .\smoke-fastapi, .\smoke-flask, .\install-react
```

On macOS or Linux:

```bash
rm -rf smoke-react smoke-vue smoke-angular smoke-svelte smoke-vanilla smoke-fastapi smoke-flask install-react
```

## Pull Requests

Before opening a pull request:

- Run the smoke tests relevant to the changed CLI paths.
- Include the exact Node and Python versions used.
- Confirm generated manifests contain valid JSON/TOML.
- Document new flags, choices, templates, or output paths.
- Add changelog entries for user-visible changes.
- Avoid committing generated smoke-test directories or installed dependencies.
- Review [SECURITY.md](SECURITY.md) for security-sensitive changes.
