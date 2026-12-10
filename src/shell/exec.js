import { spawnSync } from 'node:child_process';
import { IS_WIN, quoteWinArg } from './quote.js';

export function execProcess(cmd, args = [], { cwd, stdio = 'inherit' } = {}) {
  if (IS_WIN) {
    const commandLine = [cmd, ...args].map(quoteWinArg).join(' ');
    return spawnSync(commandLine, {
      cwd,
      stdio,
      shell: true,
      windowsVerbatimArguments: true,
    });
  }

  return spawnSync(cmd, args, {
    cwd,
    stdio,
    shell: false,
  });
}