import { getSqliteConnectorFile } from './sqlite.js';
import { getPostgresConnectorFile } from './postgres.js';

export function getDbFiles({ db = 'sqlite' } = {}) {
  if (db === 'none') {
    return {};
  }

  if (db === 'postgres') {
    return {
      'db.py': getPostgresConnectorFile(),
    };
  }

  return {
    'db.py': getSqliteConnectorFile(),
  };
}