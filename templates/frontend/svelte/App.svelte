<script lang="ts">
  import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
  import { IVLabsPlayer } from '@interactive-video-labs/svelte';
  import lessonConfig from '../lesson.cues.json';

  const decisionAdapter = new LocalStorageDecisionAdapter();
</script>

<main>
  <h1>__PROJECT_NAME__</h1>
  <IVLabsPlayer
    videoUrl={lessonConfig.videoUrl}
    cues={lessonConfig.cues}
    {decisionAdapter}
  />
</main>