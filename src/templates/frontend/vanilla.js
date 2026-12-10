export function getVanillaFiles({ ext, wrapperPkg }) {
  const vanillaCode = `import { IVLabsPlayer, LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import lessonConfig from '../../lesson.cues.json';
${wrapperPkg ? `import ${JSON.stringify(wrapperPkg)};` : ''}

let player = null;

const createPlayer = () => {
  if (player) {
    player.destroy();
  }

  const playerConfig = {
    videoUrl: lessonConfig.videoUrl,
    cues: lessonConfig.cues,
    initialState: 'idle',
    decisionAdapter: new LocalStorageDecisionAdapter(),
  }
  player = new IVLabsPlayer('player-container', playerConfig);
};



createPlayer();
`;

  return {
    [`src/main.${ext}`]: vanillaCode,
  };
}