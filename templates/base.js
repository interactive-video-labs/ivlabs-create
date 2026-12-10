export function getBaseFiles({
  projectName,
  frontend = 'vanilla',
  lang = 'ts',
  backend = 'none',
  pm = 'pnpm',
}) {
  const envLines = [
    `APP_NAME=${projectName}`,
    `FRONTEND_STACK=${frontend}`,
    `FRONTEND_LANG=${lang}`,
    `BACKEND_STACK=${backend}`,
    `API_BASE_URL=http://localhost:8000`,
  ];

  if (backend !== 'none') {
    envLines.push(`DATABASE_URL=sqlite+aiosqlite:///./ivlabs.db`);
  }

  const cuesConfig = {
    videoUrl: 'https://interactive-video-labs.github.io/assets/sample-video.mp4',
    cues: [
      {
        id: 'intro',
        time: 2,
        label: 'Introduction',
        payload: {
          message: `Welcome to ${projectName}!`,
        },
      },
      {
        id: 'segmentChange',
        time: 10,
        label: 'Choose Example Depth',
        payload: {
          interaction: {
            type: 'choice-video-segment-change',
            title: 'Choose your path',
            description: 'Select an example matching your experience level.',
            question: 'Which walkthrough would you like to see?',
            options: [
              {
                level: 'Beginner',
                video: 'https://interactive-video-labs.github.io/assets/sample-interaction-1.mp4',
              },
              {
                level: 'Advanced',
                video: 'https://interactive-video-labs.github.io/assets/sample-interaction-2.mp4',
              },
            ],
          },
        },
      },
    ],
  };

  const readmeLines = [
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
    readmeLines.push(
      '',
      '### Backend',
      '',
      '```bash',
      'cd backend',
      '# Run your FastAPI or Flask entrypoint',
      '```'
    );
  }

  return {
    '.env.example': `${envLines.join('\n')}\n`,
    'lesson.cues.json': `${JSON.stringify(cuesConfig, null, 2)}\n`,
    'README.md': `${readmeLines.join('\n')}\n`,
  };
}