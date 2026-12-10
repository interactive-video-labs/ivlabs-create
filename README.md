# ivlabs-create

<p align="center">
  <img src="https://interactive-video-labs.github.io/assets/logo.svg" width="200" alt="Interactive Video Labs logo">
</p>
<p align="center">
  <img src="https://img.shields.io/npm/v/ivlabs-create" alt="NPM Version" />
  <img src="https://img.shields.io/npm/l/ivlabs-create" alt="NPM License" />
  <img src="https://img.shields.io/npm/d18m/ivlabs-create?style=flat-square" alt="NPM Downloads" />
  <a href="https://github.com/interactive-video-labs/ivlabs-create/actions">
    <img src="https://github.com/interactive-video-labs/ivlabs-create/actions/workflows/release.yml/badge.svg" alt="Build Status" />
  </a>
  <a href="CODE_OF_CONDUCT.md">
    <img src="https://img.shields.io/badge/code_of_conduct-enforced-blue.svg" alt="Code of Conduct Enforced" />
  </a>
  <a href="SECURITY.md">
    <img src="https://img.shields.io/badge/security-policy-blue.svg" alt="Security Policy" />
  </a>
  <a href="https://github.com/interactive-video-labs/ivlabs-create/stargazers">
    <img src="https://img.shields.io/github/stars/interactive-video-labs/ivlabs-create?style=social" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/interactive-video-labs/ivlabs-create/issues">
    <img src="https://img.shields.io/github/issues/interactive-video-labs/ivlabs-create" alt="Open Issues" />
  </a>
  <a href="https://github.com/interactive-video-labs/ivlabs-create/commits">
    <img src="https://img.shields.io/github/last-commit/interactive-video-labs/ivlabs-create" alt="Last Commit" />
  </a>
</p>

`ivlabs-create` is an interactive project scaffolder for building Interactive Video Labs applications. It generates a frontend, an optional Python backend, cue metadata, environment defaults, and framework-specific package configuration from one set of CLI choices.

## Highlights

- Interactive prompts or fully flag-driven setup
- React, Vue, Angular, Svelte, and vanilla JavaScript frontends
- TypeScript and JavaScript support (`Angular` always uses TypeScript)
- Optional FastAPI or Flask backends
- `pnpm` and `npm` package manager support
- Poetry-first backend installation with a pip fallback
- Shared base files for environment variables and lesson cues
- Cross-platform command execution
- Dependency installs scoped to the generated project
- Environment diagnostics through `--doctor`

## Requirements

| Tool | Requirement |
| --- | --- |
| Node.js | 18 or newer |
| Package manager | `pnpm` or `npm` |
| Python | 3.10 or newer for generated Python backends |
| Backend installer | Poetry or `pip`/`pip3` |

The CLI checks Node.js, package managers, Python, Poetry, and pip and reports missing or available tools.

## Installation

Run the latest package without a global installation:

```bash
npx ivlabs-create
```

Install the CLI globally:

```bash
npm install --global ivlabs-create
ivlabs-create
```

## Quick Start

Interactive setup:

```bash
ivlabs-create
```

The CLI prompts for:

- Project directory name
- Frontend framework
- Frontend language, when the framework supports JavaScript
- Node package manager
- Python backend

Create a project entirely from flags:

```bash
ivlabs-create my-lesson-app \
  --frontend react \
  --lang ts \
  --backend fastapi \
  --pm pnpm
```

## CLI Reference

```text
ivlabs-create [project-name] [options]
```

| Option | Values | Description |
| --- | --- | --- |
| `--frontend` | `react`, `vue`, `angular`, `svelte`, `vanilla` | Select the frontend framework |
| `--lang` | `ts`, `js` | Select the frontend language; Angular always uses TypeScript |
| `--backend` | `fastapi`, `flask`, `none` | Select the Python backend, or omit it |
| `--pm` | `pnpm`, `npm` | Select the Node package manager |
| `--skip-install` | - | Generate files without installing dependencies |
| `--force` | - | Allow writing into an existing non-empty target directory |
| `--doctor` | - | Check the local Node, Python, package manager, Poetry, and pip tools |
| `-h`, `--help` | - | Show CLI help |
| `-v`, `--version` | - | Show the CLI version |

### Examples

React with FastAPI:

```bash
ivlabs-create my-lesson-app --frontend react --lang ts --backend fastapi --pm pnpm
```

Vue with JavaScript and no backend:

```bash
ivlabs-create my-player --frontend vue --lang js --backend none --pm npm
```

Svelte using no dependency installation:

```bash
ivlabs-create my-lesson --frontend svelte --lang ts --backend flask --skip-install
```

Overwrite files in an existing directory:

```bash
ivlabs-create my-lesson-app --frontend vanilla --lang js --backend none --force
```

Check the environment:

```bash
ivlabs-create --doctor
```

Running `ivlabs-create` with no project name starts interactive mode. If an argument is invalid or the target directory is not empty, the CLI exits with an error unless `--force` is supplied.

## Generated Project

```text
my-lesson-app/
├── .env.example
├── .gitignore
├── .editorconfig
├── lesson.cues.json
├── README.md
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── src/
│   └── vite.config.*
└── backend/                 # Only when FastAPI or Flask is selected
    ├── pyproject.toml
    └── main.py or app.py
```

Start a generated project:

```bash
cd my-lesson-app
cp .env.example .env
cd frontend
pnpm run dev
```

The generated frontend package includes Vite and the framework-specific runtime dependencies. The generated backend manifest uses Python `^3.10` and the packages for the selected backend.

### Frontend packages

| Frontend | Interactive Video Labs wrapper |
| --- | --- |
| React | `@interactive-video-labs/react` |
| Vue | `@interactive-video-labs/vue` |
| Angular | `@interactive-video-labs/angular` |
| Svelte | `@interactive-video-labs/svelte` |
| Vanilla | No wrapper package |

Every frontend includes `@interactive-video-labs/core`.

### Backend packages

| Backend | Packages |
| --- | --- |
| FastAPI | `fastapi`, `uvicorn`, `interactive-video-labs-core`, `interactive-video-labs-fastapi` |
| Flask | `flask`, `interactive-video-labs-core`, `interactive-video-labs-flask` |

## Dependency Installation

Unless `--skip-install` is set:

- The CLI uses the selected `pnpm` or `npm` command when available, and falls back to the other manager.
- Frontend commands run in the generated `frontend/` directory.
- For pnpm, the lockfile directory is scoped to `frontend/`.
- Backend installation prefers Poetry and runs `poetry install --no-root` in `backend/`.
- If Poetry is unavailable, the CLI attempts `pip3 install` or `pip install` in `backend/`.

## Ecosystem

- [Interactive Video Labs Core](https://www.npmjs.com/package/@interactive-video-labs/core)
- [React wrapper](https://www.npmjs.com/package/@interactive-video-labs/react)
- [Vue wrapper](https://www.npmjs.com/package/@interactive-video-labs/vue)
- [Angular wrapper](https://www.npmjs.com/package/@interactive-video-labs/angular)
- [Svelte wrapper](https://www.npmjs.com/package/@interactive-video-labs/svelte)

## Development

Clone and set up the repository:

```bash
git clone https://github.com/interactive-video-labs/ivlabs-create.git
cd ivlabs-create
pnpm install
```

Run the CLI from source:

```bash
pnpm run ivlabs-create
```

Build the distributable package:

```bash
pnpm build
```

Run the tests:

```bash
pnpm test
```

The build creates `dist/` and validates the copied JavaScript files with `node --check`. The published executable points to `dist/bin/ivlabs-create.js`.

See [DEVELOPER.md](DEVELOPER.md) for the source layout, implementation details, and smoke-test checklist.

## Contributing

Contributions are welcome. Please read [DEVELOPER.md](DEVELOPER.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), keep changes focused, and add or update tests for behavior changes.

## Security

Report vulnerabilities privately according to [SECURITY.md](SECURITY.md). Do not publish a sensitive proof of concept in a public issue before the maintainers coordinate a response.

## License

Released under the [MIT License](LICENSE).
