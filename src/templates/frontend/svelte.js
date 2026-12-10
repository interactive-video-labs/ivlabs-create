export function getSvelteFiles({ projectName, isTs, ext, apiBaseUrl }) {
  const scriptLangAttr = isTs ? ' lang="ts"' : '';

  const svelteCode = `<script${scriptLangAttr}>
  import { onMount } from 'svelte';
  import { IVLabsPlayer, LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
  import lessonConfig from '../../lesson.cues.json';

  const decisionAdapter = new LocalStorageDecisionAdapter();
  const apiBaseUrl = ${JSON.stringify(apiBaseUrl)};

  onMount(() => {
    const player = new IVLabsPlayer('lesson-video', {
      videoUrl: lessonConfig.videoUrl,
      cues: lessonConfig.cues,
      decisionAdapter,
    });

    return () => player.destroy();
  });
</script>

<main>
  <h1>${projectName}</h1>
  {#if apiBaseUrl}
    <p>Backend: {apiBaseUrl}</p>
  {/if}
  <div id="lesson-video"></div>
</main>
`;

  const mainCode = `import { mount } from 'svelte';
import App from './App.svelte';

const target = document.getElementById('app');
const app = target ? mount(App, { target }) : null;

export default app;
`;

  return {
    'src/App.svelte': svelteCode,
    [`src/main.${ext}`]: mainCode,
  };
}