import path from 'node:path';
import { getBaseFiles, getFrontendFiles, getBackendFiles } from '../templates/index.js';
import { writeFilesMap } from './writer.js';
import { writeFrontendPackageJson } from './frontendPkg.js';
import { writeBackendPyprojectToml } from './backendToml.js';

export function scaffoldProject(targetDir, options) {
  const { projectName, frontend, backend, lang = 'ts' } = options;
  const normalized = { ...options, lang };

  writeFilesMap(targetDir, getBaseFiles(normalized));

  const frontendDestDir = path.join(targetDir, 'frontend');
  writeFilesMap(frontendDestDir, getFrontendFiles(normalized));
  writeFrontendPackageJson(frontendDestDir, { projectName, frontend, lang });

  if (backend !== 'none') {
    const backendDestDir = path.join(targetDir, 'backend');
    writeFilesMap(backendDestDir, getBackendFiles(normalized));
    writeBackendPyprojectToml(backendDestDir, { projectName, backend });
  }
}