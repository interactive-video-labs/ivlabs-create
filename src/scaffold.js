import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WRAPPER_PACKAGES, BACKEND_PACKAGES } from './config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.resolve(__dirname, '../templates');


function copyDir(srcDir, destDir, replacements) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });

  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath, replacements);
    } else {
      let content = fs.readFileSync(srcPath, 'utf8');
      for (const [token, value] of Object.entries(replacements)) {
        content = content.replaceAll(token, value);
      }
      fs.writeFileSync(destPath, content, 'utf8');
    }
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

export function scaffoldProject(targetDir, { projectName, frontend, backend, lang = 'ts' }) {
  const replacements = {
    __PROJECT_NAME__: projectName,
    __FRONTEND__: frontend,
    __BACKEND__: backend,
    __LANG__: lang,
  };

  copyDir(path.join(TEMPLATES_DIR, 'base'), targetDir, replacements);

  const frontendBase = fs.existsSync(path.join(TEMPLATES_DIR, 'frontend', frontend))
    ? frontend
    : 'vanilla';

  const langDir = path.join(TEMPLATES_DIR, 'frontend', frontendBase, lang);
  const fallbackLangDir = path.join(TEMPLATES_DIR, 'frontend', frontendBase, 'ts');
  const resolvedFrontendDir = fs.existsSync(langDir) ? langDir : fallbackLangDir;

  const frontendDestDir = path.join(targetDir, 'frontend');
  copyDir(resolvedFrontendDir, frontendDestDir, replacements);
  writeFrontendPackageJson(frontendDestDir, { projectName, frontend, lang });

  if (backend !== 'none') {
    const backendDestDir = path.join(targetDir, 'backend');
    copyDir(path.join(TEMPLATES_DIR, 'backend', backend), backendDestDir, replacements);
    writeBackendPyprojectToml(backendDestDir, { projectName, backend });
  }
}