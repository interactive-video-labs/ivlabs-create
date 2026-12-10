export function getAngularFiles({ projectName, apiBaseUrl }) {
  const angularCode = `import { Component } from '@angular/core';
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import '@interactive-video-labs/angular';
import lessonConfig from '../lesson.cues.json';

@Component({
  selector: 'app-root',
  template: \`
    <main>
      <h1>${projectName}</h1>
      ${apiBaseUrl ? `<p>Backend: ${apiBaseUrl}</p>` : ''}
      <ivlabs-player
        [videoUrl]="videoUrl"
        [cues]="cues"
        [decisionAdapter]="decisionAdapter"
      ></ivlabs-player>
    </main>
  \`,
})
export class AppComponent {
  videoUrl = lessonConfig.videoUrl;
  cues = lessonConfig.cues;
  decisionAdapter = new LocalStorageDecisionAdapter();
}
`;

  return {
    'src/app.component.ts': angularCode,
  };
}