import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.resolve(__dirname, '../templates');

function copyDir(srcDir, destDir, replacements) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });

  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath, replacements);
    } else {
      let content = fs.readFileSync(srcPath, 'utf8');
      for (const [token, value] of Object.entries(replacements)) {
        content = content.replaceAll(token, value);
      }
      fs.writeFileSync(destPath, content, 'utf8');
    }
  }
}

export function scaffoldProject(targetDir, { projectName, frontend, backend, lang = 'ts' }) {
  const replacements = {
    __PROJECT_NAME__: projectName,
    __FRONTEND__: frontend,
    __BACKEND__: backend,
    __LANG__: lang,
  };

  copyDir(path.join(TEMPLATES_DIR, 'base'), targetDir, replacements);

  const frontendBase = fs.existsSync(path.join(TEMPLATES_DIR, 'frontend', frontend))
    ? frontend
    : 'vanilla';

  const langDir = path.join(TEMPLATES_DIR, 'frontend', frontendBase, lang);
  const fallbackLangDir = path.join(TEMPLATES_DIR, 'frontend', frontendBase, 'ts');
  const resolvedFrontendDir = fs.existsSync(langDir) ? langDir : fallbackLangDir;

  copyDir(resolvedFrontendDir, path.join(targetDir, 'frontend'), replacements);

  if (backend !== 'none') {
    copyDir(
      path.join(TEMPLATES_DIR, 'backend', backend),
      path.join(targetDir, 'backend'),
      replacements
    );
  }
}