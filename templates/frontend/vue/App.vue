<script setup lang="ts">
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import { IVLabsPlayer } from '@interactive-video-labs/vue';
import lessonConfig from '../lesson.cues.json';

const decisionAdapter = new LocalStorageDecisionAdapter();
</script>

<template>
  <main>
    <h1>__PROJECT_NAME__</h1>
    <IVLabsPlayer
      :video-url="lessonConfig.videoUrl"
      :cues="lessonConfig.cues"
      :decision-adapter="decisionAdapter"
    />
  </main>
</template>