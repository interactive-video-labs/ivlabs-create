export const WRAPPER_PACKAGES = {
  react: '@interactive-video-labs/react',
  vue: '@interactive-video-labs/vue',
  angular: '@interactive-video-labs/angular',
  svelte: '@interactive-video-labs/svelte',
};

export const BACKEND_PACKAGES = {
  fastapi: [
    'fastapi',
    'uvicorn',
    'interactive-video-labs-core',
    'interactive-video-labs-fastapi',
  ],
  flask: [
    'flask',
    'interactive-video-labs-core',
    'interactive-video-labs-flask',
  ],
};

export const DB_PACKAGES = {
  sqlite: ['sqlalchemy', 'aiosqlite'],
  postgres: ['sqlalchemy', 'asyncpg'],
};