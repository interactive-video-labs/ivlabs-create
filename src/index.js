import path from 'node:path';
import prompts from 'prompts';
import { scaffoldProject } from './scaffold.js';
import { installDependencies } from './install.js';
import { CLI_VERSION, FRONTEND_CHOICES, BACKEND_CHOICES, LANGUAGE_CHOICES, PACKAGE_MANAGER_CHOICES } from './config.js';



const MODEL_LOGO = `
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

const HELP_TEXT = `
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

function parseFlags(args) {
  const flags = {};
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') flags.help = true;
    else if (arg === '--version' || arg === '-v') flags.version = true;
    else if (arg === '--frontend' && args[i + 1]) flags.frontend = args[++i];
    else if (arg === '--backend' && args[i + 1]) flags.backend = args[++i];
    else if (arg === '--lang' && args[i + 1]) flags.lang = args[++i];
    else if (arg === '--pm' && args[i + 1]) flags.pm = args[++i];
    else if (arg === '--skip-install') flags.skipInstall = true;
    else if (!arg.startsWith('--') && !flags.projectName) flags.projectName = arg;
  }
  return flags;
}

export async function runCli(args) {
  const flags = parseFlags(args);
  if (flags.version) {
    console.log(CLI_VERSION);
    return;
  }

  console.log('');
  console.log(MODEL_LOGO);
  console.log('');



  if (flags.help) {
    console.log(HELP_TEXT);
    return;
  }

  const answers = await prompts(
    [
      {
        type: flags.projectName ? null : 'text',
        name: 'projectName',
        message: 'Project directory name:',
        initial: 'ivlabs-lesson-app',
      },
      {
        type: FRONTEND_CHOICES.includes(flags.frontend) ? null : 'select',
        name: 'frontend',
        message: 'Choose a frontend setup:',
        choices: FRONTEND_CHOICES.map((value) => ({ title: value, value })),
      },
      {
        type: LANGUAGE_CHOICES.includes(flags.lang) ? null : 'select',
        name: 'lang',
        message: 'Choose frontend language:',
        choices: [
          { title: 'TypeScript (recommended)', value: 'ts' },
          { title: 'JavaScript', value: 'js' },
        ],
      },
      {
        type: PACKAGE_MANAGER_CHOICES.includes(flags.pm) ? null : 'select',
        name: 'pm',
        message: 'Choose a Node package manager:',
        choices: PACKAGE_MANAGER_CHOICES.map((value) => ({ title: value, value })),
      },
      {
        type: BACKEND_CHOICES.includes(flags.backend) ? null : 'select',
        name: 'backend',
        message: 'Choose a Python backend setup:',
        choices: BACKEND_CHOICES.map((value) => ({ title: value, value })),
      },
    ],
    {
      onCancel: () => {
        throw new Error('Cancelled by user.');
      },
    }
  );

const config = {
    projectName: flags.projectName || answers.projectName,
    frontend: FRONTEND_CHOICES.includes(flags.frontend) ? flags.frontend : answers.frontend,
    lang: LANGUAGE_CHOICES.includes(flags.lang) ? flags.lang : answers.lang || 'ts',
    pm: PACKAGE_MANAGER_CHOICES.includes(flags.pm) ? flags.pm : answers.pm || 'pnpm',
    backend: BACKEND_CHOICES.includes(flags.backend) ? flags.backend : answers.backend,
    skipInstall: Boolean(flags.skipInstall),
  };

  const targetDir = path.resolve(process.cwd(), config.projectName);
  scaffoldProject(targetDir, config);

  if (!config.skipInstall) {
    installDependencies(targetDir, config);
  }

  console.log(`\nCreated ${config.projectName} at ${targetDir}`);
  console.log('Next steps:');
  console.log(`  cd ${config.projectName}`);
  console.log('  cp .env.example .env');
}