export function getViteConfig({ frontend, lang = 'ts' }) {
  const ext = lang === 'ts' ? 'ts' : 'js';
  const imports = ["import { defineConfig } from 'vite';"];
  const plugins = [];

  if (frontend === 'react') {
    imports.push("import react from '@vitejs/plugin-react';");
    plugins.push('react()');
  } else if (frontend === 'vue') {
    imports.push("import vue from '@vitejs/plugin-vue';");
    plugins.push('vue()');
  } else if (frontend === 'svelte') {
    imports.push("import { svelte } from '@sveltejs/vite-plugin-svelte';");
    plugins.push('svelte()');
  }

  return {
    filename: `vite.config.${ext}`,
    content: `${imports.join('\n')}

export default defineConfig({
  plugins: [${plugins.join(', ')}],
});
`,
  };
}