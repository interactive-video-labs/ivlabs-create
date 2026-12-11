export const FRONTEND_CHOICES = ['react', 'vue', 'angular', 'svelte', 'vanilla'];
export const BACKEND_CHOICES = ['fastapi', 'flask', 'none'];
export const LANGUAGE_CHOICES = ['ts', 'js'];
export const PACKAGE_MANAGER_CHOICES = ['pnpm', 'npm'];
export const DB_CHOICES = ['sqlite', 'postgres', 'none'];



export const DEFAULT_DB_URLS = {
  sqlite: 'sqlite+aiosqlite:///./ivlabs.db',
  postgres: 'postgresql+asyncpg://postgres:postgres@localhost:5432/ivlabs',
  none: '',
};