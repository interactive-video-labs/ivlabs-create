export function getSvelteFiles({ projectName, isTs, ext, apiBaseUrl }) {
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