import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const WRAPPER_PACKAGES = {
  react: '@interactive-video-labs/react',
  vue: '@interactive-video-labs/vue',
  angular: '@interactive-video-labs/angular',
  svelte: '@interactive-video-labs/svelte',
};

function hasCommand(cmd) {
  const res = spawnSync(cmd, ['--version'], { stdio: 'ignore' });
  return res.status === 0;
}

export function installDependencies(targetDir, { frontend, backend }) {
  const frontendDir = path.join(targetDir, 'frontend');
  if (fs.existsSync(frontendDir)) {
    const pm = hasCommand('pnpm') ? 'pnpm' : 'npm';
    const pkgs = ['@interactive-video-labs/core'];
    if (WRAPPER_PACKAGES[frontend]) {
      pkgs.push(WRAPPER_PACKAGES[frontend]);
    }
    const args = pm === 'pnpm' ? ['add', ...pkgs] : ['install', ...pkgs];
    spawnSync(pm, args, { cwd: frontendDir, stdio: 'inherit' });
  }

const backendDir = path.join(targetDir, 'backend');
  if (backend !== 'none' && fs.existsSync(backendDir)) {
    const pipCmd = hasCommand('pip3') ? 'pip3' : 'pip';
    const backendPkgs =
      backend === 'flask'
        ? ['flask', 'interactive-video-labs-core','interactive-video-labs-flask']
        : ['fastapi', 'uvicorn', 'interactive-video-labs-core', 'interactive-video-labs-fastapi'];

    spawnSync(pipCmd, ['install', ...backendPkgs], {
      cwd: backendDir,
      stdio: 'inherit',
    });
  }
}