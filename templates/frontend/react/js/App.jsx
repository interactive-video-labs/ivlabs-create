import React, { useMemo } from 'react';
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import { IVLabsPlayer } from '@interactive-video-labs/react';
import lessonConfig from '../lesson.cues.json';

export function App() {
  const decisionAdapter = useMemo(() => new LocalStorageDecisionAdapter(), []);

  return (
    <main>
      <h1>__PROJECT_NAME__</h1>
      <IVLabsPlayer
        videoUrl={lessonConfig.videoUrl}
        cues={lessonConfig.cues}
        decisionAdapter={decisionAdapter}
      />
    </main>
  );
}

export default App;