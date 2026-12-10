import fs from 'node:fs';
import path from 'node:path';
import { WRAPPER_PACKAGES } from '../config/index.js';

const FRAMEWORK_VITE_PLUGINS = {
  react: { pkg: '@vitejs/plugin-react', version: '^4.3.0' },
  vue: { pkg: '@vitejs/plugin-vue', version: '^5.2.0' },
  svelte: { pkg: '@sveltejs/vite-plugin-svelte', version: '^5.0.0' },
};

const FRAMEWORK_RUNTIME_DEPS = {
  react: {
    react: '^19.0.0',
    'react-dom': '^19.0.0',
  },
  vue: {
    vue: '^3.5.0',
  },
  svelte: {
    svelte: '^5.0.0',
  },
  angular: {
    '@angular/core': '^19.0.0',
    '@angular/common': '^19.0.0',
    '@angular/platform-browser': '^19.0.0',
    '@angular/compiler': '^19.0.0',
    rxjs: '^7.8.0',
    'zone.js': '^0.15.0',
  },
};

const FRAMEWORK_TS_TYPES = {
  react: {
    '@types/react': '^19.0.0',
    '@types/react-dom': '^19.0.0',
  },
};

export function writeFrontendPackageJson(frontendDir, { projectName, frontend, pm, lang }) {
  fs.mkdirSync(frontendDir, { recursive: true });

  const dependencies = {
    '@interactive-video-labs/core': 'latest',
  };

  if (WRAPPER_PACKAGES[frontend]) {
    dependencies[WRAPPER_PACKAGES[frontend]] = 'latest';
  }

  const runtimeDeps = FRAMEWORK_RUNTIME_DEPS[frontend];
  if (runtimeDeps) {
    Object.assign(dependencies, runtimeDeps);
  }

  const devDependencies = {
    vite: '^6.0.0',
  };

  const vitePlugin = FRAMEWORK_VITE_PLUGINS[frontend];
  if (vitePlugin) {
    devDependencies[vitePlugin.pkg] = vitePlugin.version;
  }

  if (lang === 'ts') {
    devDependencies.typescript = '^5.7.0';
    const tsTypes = FRAMEWORK_TS_TYPES[frontend];
    if (tsTypes) {
      Object.assign(devDependencies, tsTypes);
    }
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
    devDependencies,
  };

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