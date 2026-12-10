import { getEnvFile } from './env.js';
import { getCuesFile } from './cues.js';
import { getReadmeFile } from './readme.js';
import { getGitignoreFile } from './gitignore.js';
import { getEditorconfigFile } from './editorconfig.js';
import { getRunnerFile, getRootPkgFile } from './runner.js';

export function getBaseFiles({
  projectName,
  frontend = 'vanilla',
  lang = 'ts',
  backend = 'none',
  pm = 'pnpm',
}) {
  const ctx = { projectName, frontend, lang, backend, pm };

  return {
    '.env.example': getEnvFile(ctx),
    'lesson.cues.json': getCuesFile(ctx),
    'README.md': getReadmeFile(ctx),
    'run.mjs': getRunnerFile(ctx),
    'package.json': getRootPkgFile(ctx),
    '.gitignore': getGitignoreFile(ctx),
    '.editorconfig': getEditorconfigFile(ctx),
  };
}