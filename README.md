# ivlabs-create

<p align="center">
  <img src="https://interactive-video-labs.github.io/assets/logo.svg" width="200px" alt="Interactive Video Labs Logo" />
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

## Features

- Interactive prompts or flag-driven setup
- React, Vue, Angular, Svelte, or vanilla JavaScript frontend choices
- TypeScript or JavaScript frontend source
- Optional FastAPI or Flask backend
- `pnpm` or `npm` frontend dependency installation
- Poetry-based backend installation with an automatic pip fallback
- Dynamic `frontend/package.json` and `backend/pyproject.toml` generation
- Cross-platform process execution for Windows, macOS, and Linux
- Lockfile handling scoped to the generated `frontend/` directory

## Requirements

- Node.js 18 or newer
- Node package manager: `pnpm` or `npm`
- Python 3.10 or newer for generated backend projects
- Poetry or pip for backend dependency installation

Poetry is preferred for FastAPI and Flask projects. If Poetry is unavailable, the CLI falls back to `pip` or `pip3`.

## Installation

Run the CLI without adding it to a project:

```bash
npx ivlabs-create
```

You can also install it globally:

```bash
npm install --global ivlabs-create
ivlabs-create
```

For local development of this repository:

```bash
pnpm install
pnpm run ivlabs-create
```

## Quick Start

Interactive mode:

```bash
ivlabs-create
```

The CLI prompts for:

- Project directory name
- Frontend framework
- Frontend language
- Node package manager
- Python backend

## CLI Usage

```text
ivlabs-create [project-name] [options]
```

| Option | Values | Description |
| --- | --- | --- |
| `--frontend` | `react`, `vue`, `angular`, `svelte`, `vanilla` | Choose the frontend setup |
| `--lang` | `ts`, `js` | Choose the frontend language; `ts` is the default |
| `--backend` | `fastapi`, `flask`, `none` | Choose the optional Python backend |
| `--pm` | `pnpm`, `npm` | Choose the Node package manager |
| `--skip-install` | — | Skip frontend and backend dependency installation |
| `-h`, `--help` | — | Show CLI help |
| `-v`, `--version` | — | Show the CLI version |

### Examples

Create a React and FastAPI project:

```bash
ivlabs-create my-lesson-app --frontend react --lang ts --backend fastapi --pm pnpm
```

Create a JavaScript vanilla frontend with no backend:

```bash
ivlabs-create my-player --frontend vanilla --lang js --backend none --pm npm
```

Generate files without installing dependencies:

```bash
ivlabs-create my-lesson-app --frontend vue --lang ts --backend flask --skip-install
```

Show CLI help or version:

```bash
ivlabs-create --help
ivlabs-create --version
```

## Generated Project Structure

```text
my-lesson-app/
├── .env.example
├── lesson.cues.json
├── frontend/
│   ├── package.json
│   ├── App.tsx
│   └── ...
└── backend/              # Present only for fastapi or flask
    ├── pyproject.toml
    └── main.py or app.py
```

After scaffolding, configure and run the generated project according to its selected frontend and backend setup:

```bash
cd my-lesson-app
cp .env.example .env
```

## Generated Configuration

### Frontend package manifest

`frontend/package.json` is generated from the selected framework and language. It includes:

- `@interactive-video-labs/core`
- The matching framework wrapper, where applicable
- Vite development and build scripts
- TypeScript tooling for TypeScript projects

Framework wrapper packages:

| Frontend | npm package |
| --- | --- |
| React | `@interactive-video-labs/react` |
| Vue | `@interactive-video-labs/vue` |
| Angular | `@interactive-video-labs/angular` |
| Svelte | `@interactive-video-labs/svelte` |
| Vanilla | No wrapper package |

### Backend package manifest

Selecting FastAPI or Flask generates `backend/pyproject.toml` with Python and backend dependencies, including the relevant Interactive Video Labs packages.

| Backend | Main packages |
| --- | --- |
| FastAPI | `fastapi`, `uvicorn`, `interactive-video-labs-core`, `interactive-video-labs-fastapi` |
| Flask | `flask`, `interactive-video-labs-core`, `interactive-video-labs-flask` |

## Ecosystem

- [Interactive Video Labs Core](https://www.npmjs.com/package/@interactive-video-labs/core)
- [React wrapper](https://www.npmjs.com/package/@interactive-video-labs/react)
- [Vue wrapper](https://www.npmjs.com/package/@interactive-video-labs/vue)
- [Angular wrapper](https://www.npmjs.com/package/@interactive-video-labs/angular)
- [Svelte wrapper](https://www.npmjs.com/package/@interactive-video-labs/svelte)
- [lesson-uploader](https://github.com/interactive-video-labs/lesson-uploader) - Admin interface for lesson uploads and cue configuration
- [example-lessons](https://github.com/interactive-video-labs/example-lessons) - Sample media and cue metadata
- [docs](https://github.com/interactive-video-labs/docs) - Architecture guides and API references

## Repository Structure

```text
bin/                    Published CLI entry point
src/
  index.js              CLI prompts and flag parsing
  config.js             Choices and ecosystem package mappings
  scaffold.js           Project generation and manifest creation
  install.js            Frontend and backend installation
  exec.js               Cross-platform command execution
templates/
  base/                 Shared environment and cue files
  frontend/             Framework and language templates
  backend/              FastAPI and Flask templates
```

## Contributing

See [DEVELOPER.md](DEVELOPER.md) for setup, repository conventions, and a manual smoke-test checklist.

Please follow the repository [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and keep changes focused.

## Security

Security reports should be submitted privately through the GitHub security advisory form linked in [SECURITY.md](SECURITY.md). Do not disclose sensitive proof-of-concept details in a public issue before maintainers have coordinated a response.

## License

This project is licensed under the [MIT License](LICENSE).
