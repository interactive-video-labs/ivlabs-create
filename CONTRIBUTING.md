# Contributing

Thank you for helping improve `ivlabs-create`. Contributions of all sizes are welcome, including bug fixes, documentation updates, tests, and new scaffolding options.

## Before You Start

- Check existing issues and pull requests before opening a new one.
- For a substantial change, open an issue first to discuss the proposed behavior.
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- Review the [Developer Guide](DEVELOPER.md) for architecture, setup, and smoke-test instructions.

## Development Setup

Prerequisites:

- Node.js 18 or newer
- `pnpm` or `npm`
- Git
- Python 3.10 or newer when testing generated Python backends

Install dependencies and run the CLI from the repository:

```bash
pnpm install
pnpm run ivlabs-create
```

## Making Changes

- Keep CLI choices, package mappings, and framework support centralized.
- Preserve existing flags and generated project layouts unless a breaking change is intentional.
- Add or update tests for behavior changes.
- Update the README, Developer Guide, and changelog when user-visible behavior changes.
- Do not commit generated smoke-test directories or installed dependencies.

## Validation

Run the automated tests and package build:

```bash
pnpm test
pnpm build
```

Run the relevant smoke tests from the [Developer Guide](DEVELOPER.md) for CLI, frontend, backend, or template changes. Include the Node.js and Python versions used in your pull request.

## Submitting a Pull Request

- Keep the pull request focused on one change.
- Describe the problem, the solution, and any user-visible impact.
- Link related issues and include validation results.
- Confirm generated JSON and TOML remain valid.
- Review [SECURITY.md](SECURITY.md) before submitting security-sensitive changes.
