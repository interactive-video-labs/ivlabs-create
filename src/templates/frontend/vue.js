export function getVueFiles({ projectName, isTs, ext, apiBaseUrl }) {
    const scriptLangAttr = isTs ? ' lang="ts"' : '';

    const vueCode = `<script setup${scriptLangAttr}>
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import InteractiveVideo from '@interactive-video-labs/vue';
import lessonConfig from '../../lesson.cues.json';

const decisionAdapter = new LocalStorageDecisionAdapter();
const apiBaseUrl = ${JSON.stringify(apiBaseUrl)};
</script>

<template>
  <main>
    <h1>${projectName}</h1>
    <p v-if="apiBaseUrl">Backend: {{ apiBaseUrl }}</p>
    <InteractiveVideo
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