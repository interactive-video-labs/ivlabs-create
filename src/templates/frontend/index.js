import { WRAPPER_PACKAGES } from '../../config/index.js';
import { getReactFiles } from './react.js';
import { getVueFiles } from './vue.js';
import { getAngularFiles } from './angular.js';
import { getSvelteFiles } from './svelte.js';
import { getVanillaFiles } from './vanilla.js';

export function getFrontendFiles({
  projectName,
  frontend = 'vanilla',
  lang = 'ts',
  backend = 'none',
}) {
  const ctx = {
    projectName,
    isTs: lang === 'ts',
    ext: lang === 'ts' ? 'ts' : 'js',
    wrapperPkg: WRAPPER_PACKAGES[frontend],
    apiBaseUrl: backend !== 'none' ? 'http://localhost:8000' : '',
  };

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