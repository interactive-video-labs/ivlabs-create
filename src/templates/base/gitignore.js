export function getGitignoreFile({ backend = 'none' } = {}) {
  const lines = [
    '# Environment & local data',
    '.env',
    '.env.*',
    '!.env.example',
    '*.db',
    '*.sqlite',
    '*.sqlite3',
    '',
    '# Frontend / Node',
    'node_modules/',
    'dist/',
    'build/',
    '.vite/',
    '.angular/',
    '.svelte-kit/',
    '*.tsbuildinfo',
    '',
    '# Logs & OS/editor artifacts',
    '*.log',
    'npm-debug.log*',
    'pnpm-debug.log*',
    '.DS_Store',
    'Thumbs.db',
    '.vscode/',
    '.idea/',
  ];

  if (backend !== 'none') {
    lines.push(
      '',
      '# Python / Backend',
      '__pycache__/',
      '*.py[cod]',
      '*$py.class',
      '.venv/',
      'venv/',
      '.pytest_cache/',
      '.ruff_cache/',
      '.mypy_cache/',
      '*.egg-info/'
    );
  }

  return `${lines.join('\n')}\n`;
}