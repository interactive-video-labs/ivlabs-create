import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

export const { version: CLI_VERSION } = require('../package.json');

export const FRONTEND_CHOICES = ['react', 'vue', 'angular', 'svelte', 'vanilla'];
export const BACKEND_CHOICES = ['fastapi', 'flask', 'none'];
export const LANGUAGE_CHOICES = ['ts', 'js'];
export const PACKAGE_MANAGER_CHOICES = ['pnpm', 'npm'];

export const WRAPPER_PACKAGES = {
  react: '@interactive-video-labs/react',
  vue: '@interactive-video-labs/vue',
  angular: '@interactive-video-labs/angular',
  svelte: '@interactive-video-labs/svelte',
};

export const BACKEND_PACKAGES = {
  fastapi: [
    'fastapi',
    'uvicorn',
    'interactive-video-labs-core',
    'interactive-video-labs-fastapi',
  ],
  flask: [
    'flask',
    'interactive-video-labs-core',
    'interactive-video-labs-flask',
  ],
};