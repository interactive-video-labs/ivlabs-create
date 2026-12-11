import prompts from 'prompts';
import {
  FRONTEND_CHOICES,
  BACKEND_CHOICES,
  LANGUAGE_CHOICES,
  PACKAGE_MANAGER_CHOICES,
  DB_CHOICES,
} from '../config/index.js';

function toChoices(values) {
  return values.map((value) => ({ title: value, value }));
}

export async function resolveConfig(flags = {}) {
  const hasProjectName = Boolean(flags.projectName);
  const hasFrontend = FRONTEND_CHOICES.includes(flags.frontend);
  const hasLang = LANGUAGE_CHOICES.includes(flags.lang);
  const hasPm = PACKAGE_MANAGER_CHOICES.includes(flags.pm);
  const hasBackend = BACKEND_CHOICES.includes(flags.backend);
  const selectedFrontend = hasFrontend ? flags.frontend : undefined;
  const hasDb = DB_CHOICES.includes(flags.db);

  const questions = [
    {
      type: hasProjectName ? null : 'text',
      name: 'projectName',
      message: 'Project directory name:',
      initial: 'ivlabs-lesson-app',
    },
    {
      type: hasFrontend ? null : 'select',
      name: 'frontend',
      message: 'Choose a frontend setup:',
      choices: toChoices(FRONTEND_CHOICES),
    },
    {
      type: (previous) =>
        hasLang || (selectedFrontend || previous) === 'angular' ? null : 'select',
      name: 'lang',
      message: 'Choose frontend language:',
      choices: [
        { title: 'TypeScript (recommended)', value: 'ts' },
        { title: 'JavaScript', value: 'js' },
      ],
    },
    {
      type: hasPm ? null : 'select',
      name: 'pm',
      message: 'Choose a Node package manager:',
      choices: toChoices(PACKAGE_MANAGER_CHOICES),
    },
    {
      type: hasBackend ? null : 'select',
      name: 'backend',
      message: 'Choose a Python backend setup:',
      choices: toChoices(BACKEND_CHOICES),
    },
    {
      type: (_prev, values) => {
        if (hasDb) return null;
        const selectedBackend = hasBackend ? flags.backend : values.backend;
        return selectedBackend && selectedBackend !== 'none' ? 'select' : null;
      },
      name: 'db',
      message: 'Choose a database:',
      choices: toChoices(DB_CHOICES),
    }
  ];

  const answers = await prompts(questions, {
    onCancel: () => {
      throw new Error('Cancelled by user.');
    },
  });

  const frontend = hasFrontend ? flags.frontend : answers.frontend || 'vanilla';

  return {
    projectName: flags.projectName || answers.projectName,
    frontend,
    lang: frontend === 'angular' ? 'ts' : hasLang ? flags.lang : answers.lang || 'ts',
    pm: hasPm ? flags.pm : answers.pm || 'pnpm',
    backend: hasBackend ? flags.backend : answers.backend || 'none',
    db: hasDb ? flags.db : answers.db || 'none',
    skipInstall: Boolean(flags.skipInstall),
    force: Boolean(flags.force),
  };
}