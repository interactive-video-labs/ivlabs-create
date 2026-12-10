import { execProcess } from './exec.js';

export function hasCommand(cmd) {
  const res = execProcess(cmd, ['--version'], { stdio: 'ignore' });
  return !res.error && res.status === 0;
}

export function runCommand(cmd, args = [], cwd) {
  const res = execProcess(cmd, args, { cwd, stdio: 'inherit' });
  return !res.error && res.status === 0;
}