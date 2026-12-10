import path from 'node:path';
import { scaffoldProject } from '../scaffold/index.js';
import { installDependencies } from '../install/index.js';
import { MODEL_LOGO, HELP_TEXT, CLI_VERSION } from '../config/index.js';
import { parseFlags } from './args.js';
import { resolveConfig } from './prompts.js';
import { runDoctor } from './doctor.js';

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

  if (flags.doctor) {
    runDoctor();
    return;
  }

  const config = await resolveConfig(flags);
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