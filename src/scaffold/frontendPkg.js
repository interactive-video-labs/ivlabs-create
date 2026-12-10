import fs from 'node:fs';
import path from 'node:path';
import { WRAPPER_PACKAGES } from '../config/index.js';

export function writeFrontendPackageJson(frontendDir, { projectName, frontend, pm, lang, }) {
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

  if (pm === 'pnpm') {
    fs.writeFileSync(
      path.join(frontendDir, 'pnpm-workspace.yaml'),
      'allowBuilds:\n  esbuild: true\n',
      'utf8'
    );
  }
}