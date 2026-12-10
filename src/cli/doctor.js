import { execProcess } from '../shell/index.js';

function checkTool(cmd, args = ['--version']) {
  const res = execProcess(cmd, args, { stdio: 'pipe' });
  if (res.error || res.status !== 0) {
    return { ok: false, version: null };
  }
  const stdout = res.stdout ? String(res.stdout).trim() : '';
  const stderr = res.stderr ? String(res.stderr).trim() : '';
  const firstLine = (stdout || stderr).split(/\r?\n/)[0] || 'installed';
  return { ok: true, version: firstLine };
}

export function runDoctor() {
  const checks = [
    { label: 'Node.js', cmd: 'node', args: ['-v'], required: true },
    { label: 'pnpm', cmd: 'pnpm', args: ['--version'], required: false },
    { label: 'npm', cmd: 'npm', args: ['--version'], required: false },
    { label: 'Python 3', cmd: 'python3', args: ['--version'], required: false },
    { label: 'Python', cmd: 'python', args: ['--version'], required: false },
    { label: 'Poetry', cmd: 'poetry', args: ['--version'], required: false },
    { label: 'pip3', cmd: 'pip3', args: ['--version'], required: false },
    { label: 'pip', cmd: 'pip', args: ['--version'], required: false },
  ];

  console.log('Environment Readiness Check:\n');

  let hasRequiredFailure = false;
  for (const item of checks) {
    const result = checkTool(item.cmd, item.args);
    if (result.ok) {
      console.log(`  [ok]   ${item.label.padEnd(10)} ${result.version}`);
    } else if (item.required) {
      hasRequiredFailure = true;
      console.log(`  [fail] ${item.label.padEnd(10)} not found`);
    } else {
      console.log(`  [warn] ${item.label.padEnd(10)} not found`);
    }
  }

  console.log(
    '\nNotes: Frontend needs pnpm or npm; Python backend needs python/python3 plus poetry or pip/pip3.'
  );

  if (hasRequiredFailure) {
    process.exitCode = 1;
  }
}