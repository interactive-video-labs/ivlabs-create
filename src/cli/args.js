import {
  FRONTEND_CHOICES,
  BACKEND_CHOICES,
  LANGUAGE_CHOICES,
  PACKAGE_MANAGER_CHOICES,
  DB_CHOICES,
} from '../config/index.js';

const VALUE_FLAGS = {
  '--frontend': { key: 'frontend', choices: FRONTEND_CHOICES },
  '--backend': { key: 'backend', choices: BACKEND_CHOICES },
  '--lang': { key: 'lang', choices: LANGUAGE_CHOICES },
  '--pm': { key: 'pm', choices: PACKAGE_MANAGER_CHOICES },
  '--db': { key: 'db', choices: DB_CHOICES },
};

const BOOLEAN_FLAGS = {
  '--help': 'help',
  '-h': 'help',
  '--version': 'version',
  '-v': 'version',
  '--skip-install': 'skipInstall',
  '--force': 'force',
  '--doctor': 'doctor',
};

function readFlagValue(args, index, flagName) {
  const next = args[index + 1];
  if (!next || next.startsWith('-')) {
    throw new Error(`Missing value for ${flagName}.`);
  }
  return next;
}

export function parseFlags(args) {
  const flags = {};

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];

    if (Object.hasOwn(BOOLEAN_FLAGS, arg)) {
      flags[BOOLEAN_FLAGS[arg]] = true;
      continue;
    }

    if (Object.hasOwn(VALUE_FLAGS, arg)) {
      const { key, choices } = VALUE_FLAGS[arg];
      const value = readFlagValue(args, i, arg);
      i += 1;

      if (!choices.includes(value)) {
        throw new Error(
          `Invalid value "${value}" for ${arg}. Allowed values: ${choices.join(', ')}.`
        );
      }

      flags[key] = value;
      continue;
    }

    if (arg.startsWith('-')) {
      throw new Error(`Unknown option "${arg}". Run with --help to see supported options.`);
    }

    if (!flags.projectName) {
      flags.projectName = arg;
    } else {
      throw new Error(`Unexpected extra argument "${arg}".`);
    }
  }

  return flags;
}