import { WRAPPER_PACKAGES } from '../src/config.js';

function getApiConfigSnippet(backend, lang) {
  const apiUrl = backend !== 'none' ? 'http://localhost:8000/ivl' : '';
  if (lang === 'ts') {
    return `const projectTitle: string = ${JSON.stringify(apiUrl ? undefined : '') || ''};\n`;
  }
  return apiUrl;
}

export function getFrontendFiles({
  projectName,
  frontend = 'vanilla',
  lang = 'ts',
  backend = 'none',
}) {
  const isTs = lang === 'ts';
  const ext = isTs ? 'ts' : 'js';
  const wrapperPkg = WRAPPER_PACKAGES[frontend];
  const apiBaseUrl = backend !== 'none' ? 'http://localhost:8000' : '';

  switch (frontend) {
    case 'react': {
      const compExt = isTs ? 'tsx' : 'jsx';
      const tsTypeDecl = isTs
        ? `\ndeclare module '../lesson.cues.json' {\n  const lessonConfig: {\n    videoUrl: string;\n    cues: unknown[];\n  };\n  export default lessonConfig;\n}\n`
        : '';

      const appCode = `import { useMemo } from 'react';
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import { IVLabsPlayer } from '@interactive-video-labs/react';
import lessonConfig from '../lesson.cues.json';
${tsTypeDecl}
export function App() {
  const decisionAdapter = useMemo(() => new LocalStorageDecisionAdapter(), []);
  const apiBaseUrl = ${JSON.stringify(apiBaseUrl)};

  return (
    <main>
      <h1>${projectName}</h1>
      {apiBaseUrl ? <p>Backend: {apiBaseUrl}</p> : null}
      <IVLabsPlayer
        videoUrl={lessonConfig.videoUrl}
        cues={lessonConfig.cues}
        decisionAdapter={decisionAdapter}
      />
    </main>
  );
}

export default App;
`;

      const mainCode = `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.${compExt}';

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
`;

      return {
        [`src/App.${compExt}`]: appCode,
        [`src/main.${compExt}`]: mainCode,
      };
    }

    case 'vue': {
      const scriptLangAttr = isTs ? ' lang="ts"' : '';
      const vueCode = `<script setup${scriptLangAttr}>
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import '@interactive-video-labs/vue';
import lessonConfig from '../lesson.cues.json';

const decisionAdapter = new LocalStorageDecisionAdapter();
const apiBaseUrl = ${JSON.stringify(apiBaseUrl)};
</script>

<template>
  <main>
    <h1>${projectName}</h1>
    <p v-if="apiBaseUrl">Backend: {{ apiBaseUrl }}</p>
    <ivlabs-player
      :video-url="lessonConfig.videoUrl"
      :cues="lessonConfig.cues"
      :decision-adapter="decisionAdapter"
    />
  </main>
</template>
`;

      const mainCode = `import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#app');
`;

      return {
        'src/App.vue': vueCode,
        [`src/main.${ext}`]: mainCode,
      };
    }

    case 'angular': {
      const angularCode = `import { Component } from '@angular/core';
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import '@interactive-video-labs/angular';
import lessonConfig from '../lesson.cues.json';

@Component({
  selector: 'app-root',
  template: \`
    <main>
      <h1>${projectName}</h1>
      ${apiBaseUrl ? `<p>Backend: ${apiBaseUrl}</p>` : ''}
      <ivlabs-player
        [videoUrl]="videoUrl"
        [cues]="cues"
        [decisionAdapter]="decisionAdapter"
      ></ivlabs-player>
    </main>
  \`,
})
export class AppComponent {
  videoUrl = lessonConfig.videoUrl;
  cues = lessonConfig.cues;
  decisionAdapter = new LocalStorageDecisionAdapter();
}
`;

      return {
        'src/app.component.ts': angularCode,
      };
    }

    case 'svelte': {
      const scriptLangAttr = isTs ? ' lang="ts"' : '';
      const svelteCode = `<script${scriptLangAttr}>
  import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
  import '@interactive-video-labs/svelte';
  import lessonConfig from '../lesson.cues.json';

  const decisionAdapter = new LocalStorageDecisionAdapter();
  const apiBaseUrl = ${JSON.stringify(apiBaseUrl)};
</script>

<main>
  <h1>${projectName}</h1>
  {#if apiBaseUrl}
    <p>Backend: {apiBaseUrl}</p>
  {/if}
  <ivlabs-player
    videoUrl={lessonConfig.videoUrl}
    cues={lessonConfig.cues}
    {decisionAdapter}
  />
</main>
`;

      const mainCode = `import App from './App.svelte';

const target = document.getElementById('app');
const app = target ? new App({ target }) : null;

export default app;
`;

      return {
        'src/App.svelte': svelteCode,
        [`src/main.${ext}`]: mainCode,
      };
    }

    case 'vanilla':
    default: {
      const vanillaCode = `import { IVLabsPlayer, LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import lessonConfig from '../lesson.cues.json';
${wrapperPkg ? `import ${JSON.stringify(wrapperPkg)};` : ''}

const player = new IVLabsPlayer({
  containerId: 'player-container',
  videoUrl: lessonConfig.videoUrl,
  cues: lessonConfig.cues,
  initialState: 'idle',
  decisionAdapter: new LocalStorageDecisionAdapter(),
});

player.init();
`;

      return {
        [`src/main.${ext}`]: vanillaCode,
      };
    }
  }
}

export { getApiConfigSnippet };