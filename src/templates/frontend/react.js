export function getReactFiles({ projectName, isTs, apiBaseUrl }) {
  const compExt = isTs ? 'tsx' : 'jsx';
  const tsTypeDecl = isTs
    ? `\ndeclare module '../../lesson.cues.json' {\n  const lessonConfig: {\n    videoUrl: string;\n    cues: unknown[];\n  };\n  export default lessonConfig;\n}\n`
    : '';

  const appCode = `import { useMemo } from 'react';
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import { InteractiveVideo } from '@interactive-video-labs/react';
import lessonConfig from '../../lesson.cues.json';  
${tsTypeDecl}
export function App() {
  const decisionAdapter = useMemo(() => new LocalStorageDecisionAdapter(), []);
  const apiBaseUrl = ${JSON.stringify(apiBaseUrl)};

  return (
    <main>
      <h1>${projectName}</h1>
      {apiBaseUrl ? <p>Backend: {apiBaseUrl}</p> : null}
      <InteractiveVideo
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