export function getTsConfig({ frontend, lang = 'ts' }) {
  if (lang !== 'ts') return null;

  const compilerOptions = {
    target: 'ES2022',
    module: 'ESNext',
    moduleResolution: 'bundler',
    strict: true,
    skipLibCheck: true,
    esModuleInterop: true,
    resolveJsonModule: true,
    isolatedModules: true,
    noEmit: true,
  };

  if (frontend === 'react') {
    compilerOptions.jsx = 'react-jsx';
  }

  return `${JSON.stringify({ compilerOptions, include: ['src'] }, null, 2)}\n`;
}