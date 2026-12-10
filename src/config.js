import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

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

export const MODEL_LOGO = `
  ╔═════════════════════════════════════════════════════════╗
  ║  ┌──────────────────────────────────────────────────┐   ║
  ║  │   ██╗ ██╗   ██╗ ██╗      █████╗ ██████╗ ███████╗ │   ║
  ║  │   ██║ ██║   ██║ ██║     ██╔══██╗██╔══██╗██╔════╝ │   ║
  ║  │   ██║ ██║   ██║ ██║     ███████║██████╔╝███████╗ │   ║
  ║  │   ██║ ╚██╗ ██╔╝ ██║     ██╔══██║██╔══██╗╚════██║ │   ║
  ║  │   ██║  ╚████╔╝  ███████╗██║  ██║██████╔╝███████║ │   ║
  ║  │   ╚═╝   ╚═══╝   ╚══════╝╚═╝  ╚═╝╚═════╝ ╚══════╝ │   ║
  ║  │                                                  │   ║
  ║  │        ──●─────────▶ [ ▶ BRANCH ] ────●──       │   ║
  ║  └──────────────────────────────────────────────────┘   ║
  ╚═════════════════════════════════════════════════════════╝
       INTERACTIVE VIDEO LABS  •  ivlabs-create
`.trim();

export const HELP_TEXT = `
Usage:
  ivlabs-create [project-name] [options]
  pnpm run ivlabs-create -- [project-name] [options]

Options:
  -h, --help                 Show this help message and exit
  -v, --version              Show the CLI version and exit
  --frontend <framework>     Frontend setup: ${FRONTEND_CHOICES.join(', ')}
  --lang <ts|js>             Frontend language: ts (default), js
  --backend <framework>      Backend setup: ${BACKEND_CHOICES.join(', ')}
  --pm <manager>             Node package manager: ${PACKAGE_MANAGER_CHOICES.join(', ')}
  --skip-install             Skip installing frontend and backend dependencies

Examples:
  ivlabs-create my-lesson-app --frontend react --lang ts --backend fastapi
  pnpm run ivlabs-create -- my-js-app --frontend vanilla --lang js --backend flask --skip-install
`.trim();



const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const TEMPLATES_DIR = path.resolve(__dirname, '../templates');