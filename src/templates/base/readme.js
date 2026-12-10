export function getReadmeFile({ projectName, frontend, lang, backend, pm }) {
  const lines = [
    `# ${projectName}`,
    '',
    `Scaffolded with **ivlabs-create** using **${frontend}** (${lang}) on the frontend and **${backend}** on the backend.`,
    '',
    '## Setup',
    '',
    '```bash',
    'cp .env.example .env',
    '```',
    '',
    '### Frontend',
    '',
    '```bash',
    'cd frontend',
    `${pm} run dev`,
    '```',
  ];

  if (backend !== 'none') {
    lines.push(
      '',
      '### Backend',
      '',
      '```bash',
      'cd backend',
      '# Run your FastAPI or Flask entrypoint',
      '```'
    );
  }

  return `${lines.join('\n')}\n`;
}