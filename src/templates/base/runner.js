export function getRootPkgFile({ projectName }) {
    const pkg = {
        name: projectName,
        private: true,
        type: 'module',
        scripts: {
            dev: 'node run.mjs dev',
            'dev:web': 'node run.mjs web',
            'dev:api': 'node run.mjs api',
            build: 'node run.mjs build',
            preview: 'node run.mjs preview',
            status: 'node run.mjs status',
        },
    };

    return `${JSON.stringify(pkg, null, 2)}\n`;
}

export function getRunnerFile() {
    return `import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const rootDir = process.cwd();
const frontendDir = path.join(rootDir, 'frontend');
const backendDir = path.join(rootDir, 'backend');

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return {};
  const vars = {};
  for (const rawLine of fs.readFileSync(envPath, 'utf8').split(/\\r?\\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    vars[key] = val;
  }
  return vars;
}

function hasCommand(cmd) {
  return new Promise((resolve) => {
    const child = spawn(cmd, ['--version'], {
      stdio: 'ignore',
      shell: process.platform === 'win32',
    });
    child.on('error', () => resolve(false));
    child.on('exit', (code) => resolve(code === 0));
  });
}

async function detectNodePm() {
  const pkgPath = path.join(frontendDir, 'package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    if (typeof pkg.packageManager === 'string') {
      if (pkg.packageManager.startsWith('pnpm')) return 'pnpm';
      if (pkg.packageManager.startsWith('npm')) return 'npm';
      if (pkg.packageManager.startsWith('yarn')) return 'yarn';
    }
  }
  if (await hasCommand('pnpm')) return 'pnpm';
  return 'npm';
}

function detectBackendEntry() {
  if (!fs.existsSync(backendDir)) return null;
  if (fs.existsSync(path.join(backendDir, 'main.py'))) {
    return { kind: 'fastapi', target: 'main:app' };
  }
  if (fs.existsSync(path.join(backendDir, 'app.py'))) {
    return { kind: 'flask', target: 'app.py' };
  }
  return null;
}

function spawnService(label, cmd, args, cwd, env) {
  const child = spawn(cmd, args, {
    cwd,
    env: { ...process.env, ...env },
    stdio: 'pipe',
    shell: process.platform === 'win32',
  });

  const prefix = \`[\${label}] \`;
  child.stdout?.on('data', (chunk) => {
    for (const line of chunk.toString().split(/\\r?\\n/)) {
      if (line.length) process.stdout.write(\`\${prefix}\${line}\\n\`);
    }
  });

  child.stderr?.on('data', (chunk) => {
    for (const line of chunk.toString().split(/\\r?\\n/)) {
      if (line.length) process.stderr.write(\`\${prefix}\${line}\\n\`);
    }
  });

  return child;
}

function runOnce(label, cmd, args, cwd, env) {
  return new Promise((resolve, reject) => {
    const child = spawnService(label, cmd, args, cwd, env);
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(\`\${label} exited with code \${code ?? 1}\`));
    });
  });
}

async function startDev({ web = true, api = true }, env) {
  const children = [];
  let shuttingDown = false;

  const shutdown = (exitCode = 0) => {
    if (shuttingDown) return;
    shuttingDown = true;
    for (const child of children) {
      if (!child.killed) {
        child.kill('SIGTERM');
      }
    }
    setTimeout(() => process.exit(exitCode), 300);
  };

  process.on('SIGINT', () => shutdown(0));
  process.on('SIGTERM', () => shutdown(0));

  if (web && fs.existsSync(frontendDir)) {
    const pm = await detectNodePm();
    children.push(spawnService('web', pm, ['run', 'dev'], frontendDir, env));
  }

  if (api) {
    const backend = detectBackendEntry();
    if (backend) {
      const hasPoetry = await hasCommand('poetry');
      const hasPyproject = fs.existsSync(path.join(backendDir, 'pyproject.toml'));

      if (backend.kind === 'fastapi') {
        const args =
          hasPoetry && hasPyproject
            ? ['run', 'uvicorn', backend.target, '--reload', '--port', env.API_PORT || '8000']
            : ['-m', 'uvicorn', backend.target, '--reload', '--port', env.API_PORT || '8000'];
        const cmd =
          hasPoetry && hasPyproject
            ? 'poetry'
            : (await hasCommand('python3'))
              ? 'python3'
              : 'python';
        children.push(spawnService('api', cmd, args, backendDir, env));
      } else if (backend.kind === 'flask') {
        const args =
          hasPoetry && hasPyproject ? ['run', 'python', backend.target] : [backend.target];
        const cmd =
          hasPoetry && hasPyproject
            ? 'poetry'
            : (await hasCommand('python3'))
              ? 'python3'
              : 'python';
        children.push(spawnService('api', cmd, args, backendDir, env));
      }
    }
  }

  if (children.length === 0) {
    console.log('No runnable services found for this selection.');
    return;
  }

  await new Promise((resolve) => {
    let remaining = children.length;
    for (const child of children) {
      child.on('exit', () => {
        remaining -= 1;
        if (remaining <= 0 && !shuttingDown) {
          resolve();
        }
      });
    }
  });
}

function printStatus(env) {
  const backend = detectBackendEntry();
  console.log('Project root:', rootDir);
  console.log('Frontend dir:', fs.existsSync(frontendDir) ? 'present' : 'missing');
  console.log('Backend:', backend ? \`\${backend.kind} (\${backend.target})\` : 'none');
  console.log('API_BASE_URL:', env.API_BASE_URL || 'http://localhost:8000');
}

function printHelp() {
  console.log(\`Usage: node run.mjs <command>

Commands:
  dev          Start frontend + backend (if present) in dev mode
  web          Start only the frontend dev server
  api          Start only the backend server (if present)
  build        Run production build in frontend/
  preview      Preview the production build in frontend/
  status       Print detected frontend, backend, and env settings
  help         Show this help message
\`);
}

const command = process.argv[2] || 'dev';
const env = {
  ...loadEnvFile(path.join(rootDir, '.env')),
  ...loadEnvFile(path.join(rootDir, '.env.example')),
};

try {
  switch (command) {
    case 'dev':
      await startDev({ web: true, api: true }, env);
      break;
    case 'web':
      await startDev({ web: true, api: false }, env);
      break;
    case 'api':
      await startDev({ web: false, api: true }, env);
      break;
    case 'build': {
      const pm = await detectNodePm();
      await runOnce('build', pm, ['run', 'build'], frontendDir, env);
      break;
    }
    case 'preview': {
      const pm = await detectNodePm();
      await runOnce('preview', pm, ['run', 'preview'], frontendDir, env);
      break;
    }
    case 'status':
      printStatus(env);
      break;
    case 'help':
    case '--help':
    case '-h':
      printHelp();
      break;
    default:
      console.error(\`Unknown command: \${command}\`);
      printHelp();
      process.exitCode = 1;
  }
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
}
`;}
