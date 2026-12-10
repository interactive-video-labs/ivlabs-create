import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));

const banner = {
  js: `/**
 *
 * ${pkg.description}
 * ${pkg.name} v${pkg.version}
 * @author ${pkg.author}
 * @license ${pkg.license}
 *
 */
`,
};

function addBannerAndCheck(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      addBannerAndCheck(filePath);
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.js')) continue;

    const source = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
    const output = source.startsWith('#!')
      ? `${source.slice(0, source.indexOf('\n') + 1)}${banner.js}${source.slice(source.indexOf('\n') + 1)}`
      : `${banner.js}${source}`;
    fs.writeFileSync(filePath, output);
    const result = spawnSync(process.execPath, ['--check', filePath], { stdio: 'inherit' });

    if (result.status !== 0) {
      process.exit(result.status ?? 1);
    }
  }
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const directory of ['bin', 'src', 'templates']) {
  fs.cpSync(path.join(rootDir, directory), path.join(distDir, directory), {
    recursive: true,
  });
}

const distPackage = {
  ...pkg,
  bin: { 'ivlabs-create': './bin/ivlabs-create.js' },
};
fs.writeFileSync(
  path.join(distDir, 'package.json'),
  `${JSON.stringify(distPackage, null, 2)}\n`
);

for (const directory of ['bin', 'src']) {
  addBannerAndCheck(path.join(distDir, directory));
}

console.log(`Build completed: distribution package created at ${distDir}`);
