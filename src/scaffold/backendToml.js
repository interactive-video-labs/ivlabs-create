import fs from 'node:fs';
import path from 'node:path';
import { BACKEND_PACKAGES } from '../config/index.js';

const DB_PACKAGES = {
  sqlite: ['sqlalchemy', 'aiosqlite'],
  postgres: ['sqlalchemy', 'asyncpg'],
};

export function writeBackendPyprojectToml(backendDir, { projectName, backend, db = 'sqlite' }) {
  const deps = BACKEND_PACKAGES[backend];
  if (!deps) return;

  const extraDbDeps = DB_PACKAGES[db] ?? [];
  const allDeps = [...new Set([...deps, ...extraDbDeps])];

  fs.mkdirSync(backendDir, { recursive: true });

  const poetryDeps = [
    'python = "^3.10"',
    ...allDeps.map((pkg) => `${pkg} = "*"`),
  ].join('\n');

  const toml = `[tool.poetry]
name = "${projectName}-backend"
version = "0.1.0"
description = "Backend service for ${projectName}"
authors = ["Developer <dev@example.com>"]
package-mode = false

[tool.poetry.dependencies]
${poetryDeps}

[build-system]
requires = ["poetry-core"]
build-backend = "poetry.core.masonry.api"
`;

  fs.writeFileSync(path.join(backendDir, 'pyproject.toml'), toml, 'utf8');
}