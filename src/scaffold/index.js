import path from 'node:path';
import { getBaseFiles, getFrontendFiles, getBackendFiles } from '../templates/index.js';
import { validateProjectName, assertTargetDirReady } from './guard.js';
import { writeFilesMap } from './writer.js';
import { writeFrontendPackageJson } from './frontendPkg.js';
import { writeBackendPyprojectToml } from './backendToml.js';

export function scaffoldProject(targetDir, options) {
  const { frontend, backend, pm, lang = 'ts', force = false, } = options;
  const projectName = validateProjectName(options.projectName);
  const resolvedTargetDir = assertTargetDirReady(targetDir, { force });
  const normalized = { ...options, projectName, lang };

  const createdFiles = [];
  writeFilesMap(resolvedTargetDir, getBaseFiles(normalized), createdFiles);

  const frontendDestDir = path.join(resolvedTargetDir, 'frontend');
  writeFilesMap(frontendDestDir, getFrontendFiles(normalized), createdFiles);
  writeFrontendPackageJson(frontendDestDir, { projectName, frontend, pm, lang });
  createdFiles.push(path.relative(process.cwd(), path.join(frontendDestDir, 'package.json')));

  if (backend !== 'none') {
    const backendDestDir = path.join(resolvedTargetDir, 'backend');
    writeFilesMap(backendDestDir, getBackendFiles(normalized), createdFiles);
    writeBackendPyprojectToml(backendDestDir, { projectName, backend });
    createdFiles.push(path.relative(process.cwd(), path.join(backendDestDir, 'pyproject.toml')));
  }

  return { targetDir: resolvedTargetDir, createdFiles };
}