import fs from 'node:fs';
import path from 'node:path';

const INVALID_NAME_CHARS = /[<>:"/\\|?*\u0000-\u001F]/;

export function validateProjectName(projectName) {
  if (typeof projectName !== 'string') {
    throw new Error('Project name must be a string.');
  }

  const trimmed = projectName.trim();
  if (!trimmed) {
    throw new Error('Project name cannot be empty.');
  }

  if (trimmed === '.' || trimmed === '..') {
    throw new Error(`Invalid project name "${projectName}".`);
  }

  if (INVALID_NAME_CHARS.test(trimmed)) {
    throw new Error(
      `Project name "${projectName}" contains invalid path characters.`
    );
  }

  return trimmed;
}

export function assertTargetDirReady(targetDir, { force = false } = {}) {
  const resolved = path.resolve(targetDir);

  if (!fs.existsSync(resolved)) {
    return resolved;
  }

  const stat = fs.statSync(resolved);
  if (!stat.isDirectory()) {
    throw new Error(
      `Target path "${resolved}" already exists and is not a directory.`
    );
  }

  const entries = fs.readdirSync(resolved);
  if (entries.length > 0 && !force) {
    throw new Error(
      `Target directory "${resolved}" is not empty. Choose another name or pass --force to overwrite.`
    );
  }

  return resolved;
}