import { getFastapiFiles } from './fastapi.js';
import { getFlaskFiles } from './flask.js';

export function getBackendFiles({ projectName, backend = 'none' }) {
  if (backend === 'fastapi') {
    return getFastapiFiles({ projectName });
  }

  if (backend === 'flask') {
    return getFlaskFiles({ projectName });
  }

  return {};
}