import { WRAPPER_PACKAGES } from '../../config/index.js';
import { getIndexHtml } from './html.js';
import { getViteConfig } from './viteConfig.js';
import { getTsConfig } from './tsconfig.js';
import { getReactFiles } from './react.js';
import { getVueFiles } from './vue.js';
import { getAngularFiles } from './angular.js';
import { getSvelteFiles } from './svelte.js';
import { getVanillaFiles } from './vanilla.js';

function getFrameworkFiles(frontend, ctx) {
  switch (frontend) {
    case 'react':
      return getReactFiles(ctx);
    case 'vue':
      return getVueFiles(ctx);
    case 'angular':
      return getAngularFiles(ctx);
    case 'svelte':
      return getSvelteFiles(ctx);
    case 'vanilla':
    default:
      return getVanillaFiles(ctx);
  }
}

export function getFrontendFiles({
  projectName,
  frontend = 'vanilla',
  lang = 'ts',
  backend = 'none',
}) {
  const isTs = lang === 'ts';
  const ext = isTs ? 'ts' : 'js';
  const ctx = {
    projectName,
    frontend,
    lang,
    backend,
    isTs,
    ext,
    wrapperPkg: WRAPPER_PACKAGES[frontend],
    apiBaseUrl: backend !== 'none' ? 'http://localhost:8000' : '',
  };

  const viteCfg = getViteConfig(ctx);
  const tsConfig = getTsConfig(ctx);
  const frameworkFiles = getFrameworkFiles(frontend, ctx);

  const files = {
    'index.html': getIndexHtml(ctx),
    [viteCfg.filename]: viteCfg.content,
  };

  if (tsConfig) {
    files['tsconfig.json'] = tsConfig;
  }

  for (const [relPath, content] of Object.entries(frameworkFiles)) {
    if (content == null) continue;
    files[relPath.startsWith('src/') ? relPath : `src/${relPath}`] = content;
  }

  return files;
}