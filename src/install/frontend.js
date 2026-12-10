import fs from 'node:fs';
import path from 'node:path';
import { hasCommand, runCommand } from '../shell/index.js';
import { PACKAGE_MANAGER_CHOICES, WRAPPER_PACKAGES } from '../config/index.js';

export function resolveFrontendPm(pm) {
  const preferred = PACKAGE_MANAGER_CHOICES.includes(pm) ? pm : 'pnpm';
  const fallback = preferred === 'pnpm' ? 'npm' : 'pnpm';

  if (hasCommand(preferred)) return preferred;
  if (hasCommand(fallback)) return fallback;
  return null;
}

export function installFrontendDependencies(targetDir, { frontend, pm }) {
  const frontendDir = path.join(targetDir, 'frontend');
  if (!fs.existsSync(frontendDir)) return;

  const chosenPm = resolveFrontendPm(pm);
  if (!chosenPm) return;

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