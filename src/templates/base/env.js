export function getEnvFile({
  projectName,
  frontend = 'vanilla',
  lang = 'ts',
  backend = 'none',
  db = 'none',
  databaseUrl = '',
}) {
  const lines = [
    `APP_NAME=${projectName}`,
    `FRONTEND_STACK=${frontend}`,
    `FRONTEND_LANG=${lang}`,
    `BACKEND_STACK=${backend}`,
    `DB_PROVIDER=${db}`,
  ];

  if (backend !== 'none') {
    lines.push('API_BASE_URL=http://localhost:8000');
    if (db !== 'none' && databaseUrl) {
      lines.push(`DATABASE_URL=${databaseUrl}`);
    }
  }

  return `${lines.join('\n')}\n`;
}