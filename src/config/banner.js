import {
  FRONTEND_CHOICES,
  BACKEND_CHOICES,
  PACKAGE_MANAGER_CHOICES,
} from './choices.js';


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
  --lang <ts|js>             Frontend language: ts (default), js (Angular uses ts)
  --backend <framework>      Backend setup: ${BACKEND_CHOICES.join(', ')}
  --pm <manager>             Node package manager: ${PACKAGE_MANAGER_CHOICES.join(', ')}
  --skip-install             Skip installing frontend and backend dependencies
  --force                    Overwrite files if the target directory is not empty
  --doctor                   Check local Node, package manager, and Python tooling

Examples:
  ivlabs-create my-lesson-app --frontend react --lang ts --backend fastapi
  pnpm run ivlabs-create -- my-js-app --frontend vanilla --lang js --backend flask --skip-install --force
`.trim();