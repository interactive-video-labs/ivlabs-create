import { IVLabsPlayer, LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import lessonConfig from '../lesson.cues.json' with { type: 'json' };

const player = new IVLabsPlayer({
  containerId: 'player-container',
  videoUrl: lessonConfig.videoUrl,
  cues: lessonConfig.cues,
  initialState: 'idle',
  decisionAdapter: new LocalStorageDecisionAdapter(),
});

player.init();