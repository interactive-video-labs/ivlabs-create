import fs from 'node:fs';
import path from 'node:path';
import { hasCommand, runCommand } from './shell/index.js';
import { PACKAGE_MANAGER_CHOICES, WRAPPER_PACKAGES, BACKEND_PACKAGES } from './config/index.js';

function resolveFrontendPm(pm) {
  const preferred = PACKAGE_MANAGER_CHOICES.includes(pm) ? pm : 'pnpm';
  const fallback = preferred === 'pnpm' ? 'npm' : 'pnpm';

  if (hasCommand(preferred)) return preferred;
  if (hasCommand(fallback)) return fallback;
  return null;
}

export function installDependencies(targetDir, { frontend, backend, pm }) {
  const frontendDir = path.join(targetDir, 'frontend');
  if (fs.existsSync(frontendDir)) {
    const chosenPm = resolveFrontendPm(pm);

    if (chosenPm) {
      const pkgs = ['@interactive-video-labs/core'];
      if (WRAPPER_PACKAGES[frontend]) {
        pkgs.push(WRAPPER_PACKAGES[frontend]);
      }

      const args =
        chosenPm === 'pnpm'
          ? ['add', '--lockfile-dir', frontendDir, ...pkgs]
          : ['install', ...pkgs];

      runCommand(chosenPm, args, frontendDir);
    }
  }

  const backendDir = path.join(targetDir, 'backend');
  const backendPkgs = BACKEND_PACKAGES[backend];
  if (backend !== 'none' && backendPkgs && fs.existsSync(backendDir)) {
    if (fs.existsSync(path.join(backendDir, 'pyproject.toml')) && hasCommand('poetry')) {
      runCommand('poetry', ['install', '--no-root'], backendDir);
    } else {
      const pipCmd = hasCommand('pip3') ? 'pip3' : 'pip';
      runCommand(pipCmd, ['install', ...backendPkgs], backendDir);
    }
  }
}