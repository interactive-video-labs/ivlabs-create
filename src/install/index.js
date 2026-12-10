import { installFrontendDependencies } from './frontend.js';
import { installBackendDependencies } from './backend.js';

export function installDependencies(targetDir, options) {
  installFrontendDependencies(targetDir, options);
  installBackendDependencies(targetDir, options);
}