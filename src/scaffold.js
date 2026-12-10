import fs from 'node:fs';
import path from 'node:path';
import { WRAPPER_PACKAGES, BACKEND_PACKAGES } from './config.js';
import { getBaseFiles } from '../templates/base.js';
import { getFrontendFiles } from '../templates/frontend.js';
import { getBackendFiles } from '../templates/backend.js';

function writeFilesMap(destDir, filesMap) {
  if (!filesMap) return;
  for (const [relPath, content] of Object.entries(filesMap)) {
    const fullPath = path.join(destDir, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
  }
}

function writeFrontendPackageJson(frontendDir, { projectName, frontend, lang }) {
  fs.mkdirSync(frontendDir, { recursive: true });

  const dependencies = {
    '@interactive-video-labs/core': 'latest',
  };

  if (WRAPPER_PACKAGES[frontend]) {
    dependencies[WRAPPER_PACKAGES[frontend]] = 'latest';
  }

  const pkg = {
    name: `${projectName}-frontend`,
    version: '0.1.0',
    private: true,
    type: 'module',
    scripts: {
      dev: 'vite',
      build: lang === 'ts' ? 'tsc --noEmit && vite build' : 'vite build',
    },
    dependencies,
  };

  if (lang === 'ts') {
    pkg.devDependencies = {
      typescript: '^5.7.0',
    };
  }

  fs.writeFileSync(
    path.join(frontendDir, 'package.json'),
    `${JSON.stringify(pkg, null, 2)}\n`,
    'utf8'
  );
}

function writeBackendPyprojectToml(backendDir, { projectName, backend }) {
  const deps = BACKEND_PACKAGES[backend];
  if (!deps) return;

  fs.mkdirSync(backendDir, { recursive: true });

  const poetryDeps = [
    'python = "^3.10"',
    ...deps.map((pkg) => `${pkg} = "*"`),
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

export function scaffoldProject(targetDir, options) {
  const { projectName, frontend, backend, lang = 'ts' } = options;
  const normalized = { ...options, lang };

  writeFilesMap(targetDir, getBaseFiles(normalized));

  const frontendDestDir = path.join(targetDir, 'frontend');
  writeFilesMap(frontendDestDir, getFrontendFiles(normalized));
  writeFrontendPackageJson(frontendDestDir, { projectName, frontend, lang });

  if (backend !== 'none') {
    const backendDestDir = path.join(targetDir, 'backend');
    writeFilesMap(backendDestDir, getBackendFiles(normalized));
    writeBackendPyprojectToml(backendDestDir, { projectName, backend });
  }
}