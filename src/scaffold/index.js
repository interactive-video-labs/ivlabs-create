import path from 'node:path';
import { getBaseFiles, getFrontendFiles, getBackendFiles, getDbFiles } from '../templates/index.js';
import { validateProjectName, assertTargetDirReady } from './guard.js';
import { writeFilesMap } from './writer.js';
import { writeFrontendPackageJson } from './frontendPkg.js';
import { writeBackendPyprojectToml } from './backendToml.js';
import { DEFAULT_DB_URLS } from '../config/choices.js';

export function scaffoldProject(targetDir, options) {
const { frontend, backend, pm, lang = 'ts', force = false } = options;
  const projectName = validateProjectName(options.projectName);
  const resolvedTargetDir = assertTargetDirReady(targetDir, { force });

  const db = backend === 'none' ? 'none' : options.db || 'sqlite';
  const databaseUrl =
    db === 'none' ? '' : options.databaseUrl || DEFAULT_DB_URLS[db] || DEFAULT_DB_URLS.sqlite;

  const normalized = {
    ...options,
    projectName,
    frontend,
    lang,
    backend,
    pm,
    db,
    databaseUrl,
  };
  const createdFiles = [];
  writeFilesMap(resolvedTargetDir, getBaseFiles(normalized), createdFiles);

  const frontendDestDir = path.join(resolvedTargetDir, 'frontend');
  writeFilesMap(frontendDestDir, getFrontendFiles(normalized), createdFiles);
  writeFrontendPackageJson(frontendDestDir, { projectName, frontend, pm, lang });
  createdFiles.push(path.relative(process.cwd(), path.join(frontendDestDir, 'package.json')));

  if (backend !== 'none') {
    const backendDestDir = path.join(resolvedTargetDir, 'backend');
    writeFilesMap(backendDestDir, getBackendFiles(normalized), createdFiles);
    writeFilesMap(backendDestDir, getDbFiles(normalized), createdFiles);
    writeBackendPyprojectToml(backendDestDir, { projectName, backend });
    createdFiles.push(path.relative(process.cwd(), path.join(backendDestDir, 'pyproject.toml')));
  }

  return { targetDir: resolvedTargetDir, createdFiles };
}