export function getVanillaFiles({ ext, wrapperPkg }) {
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