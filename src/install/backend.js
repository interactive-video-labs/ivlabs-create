import fs from 'node:fs';
import path from 'node:path';
import { hasCommand, runCommand } from '../shell/index.js';
import { BACKEND_PACKAGES } from '../config/index.js';

export function installBackendDependencies(targetDir, { backend }) {
  const backendDir = path.join(targetDir, 'backend');
  const backendPkgs = BACKEND_PACKAGES[backend];
  if (backend === 'none' || !backendPkgs || !fs.existsSync(backendDir)) {
    return;
  }

  if (fs.existsSync(path.join(backendDir, 'pyproject.toml')) && hasCommand('poetry')) {
    runCommand('poetry', ['install', '--no-root'], backendDir);
    return;
  }

  const pipCmd = hasCommand('pip3') ? 'pip3' : 'pip';
  runCommand(pipCmd, ['install', ...backendPkgs], backendDir);
}