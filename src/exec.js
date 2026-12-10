import { spawnSync } from 'node:child_process';

const IS_WIN = process.platform === 'win32';

function quoteWinArg(arg) {
  const str = String(arg);
  if (str.length === 0) return '""';
  if (!/[\s"&<>|^()]/.test(str)) return str;
  return `"${str.replace(/"/g, '""')}"`;
}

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

export function hasCommand(cmd) {
  const res = execProcess(cmd, ['--version'], { stdio: 'ignore' });
  return !res.error && res.status === 0;
}

export function runCommand(cmd, args = [], cwd) {
  const res = execProcess(cmd, args, { cwd, stdio: 'inherit' });
  return !res.error && res.status === 0;
}