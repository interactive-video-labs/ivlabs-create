import path from 'node:path';
import prompts from 'prompts';
import { scaffoldProject } from './scaffold.js';
import { installDependencies } from './install.js';

const FRONTEND_CHOICES = ['react', 'vue', 'angular', 'svelte', 'vanilla'];
const BACKEND_CHOICES = ['fastapi', 'flask', 'none'];
const LANGUAGE_CHOICES = ['ts', 'js'];

function parseFlags(args) {
  const flags = {};
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--frontend' && args[i + 1]) flags.frontend = args[++i];
    else if (arg === '--backend' && args[i + 1]) flags.backend = args[++i];
    else if (arg === '--lang' && args[i + 1]) flags.lang = args[++i];
    else if (arg === '--skip-install') flags.skipInstall = true;
    else if (!arg.startsWith('--') && !flags.projectName) flags.projectName = arg;
  }
  return flags;
}

export async function runCli(args) {
  const flags = parseFlags(args);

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
        type: BACKEND_CHOICES.includes(flags.backend) ? null : 'select',
        name: 'backend',
        message: 'Choose a Python backend setup:',
        choices: BACKEND_CHOICES.map((value) => ({ title: value, value })),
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
    backend: BACKEND_CHOICES.includes(flags.backend) ? flags.backend : answers.backend,
    lang: LANGUAGE_CHOICES.includes(flags.lang) ? flags.lang : answers.lang || 'ts',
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