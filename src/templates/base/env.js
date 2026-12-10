export function getEnvFile({ projectName, frontend, lang, backend }) {
  const lines = [
    `APP_NAME=${projectName}`,
    `FRONTEND_STACK=${frontend}`,
    `FRONTEND_LANG=${lang}`,
    `BACKEND_STACK=${backend}`,
    `API_BASE_URL=http://localhost:8000`,
  ];

  if (backend !== 'none') {
    lines.push(`DATABASE_URL=sqlite+aiosqlite:///./ivlabs.db`);
  }

  return `${lines.join('\n')}\n`;
}