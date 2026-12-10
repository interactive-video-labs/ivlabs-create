export function getAngularFiles({ projectName, apiBaseUrl }) {
  const angularCode = `import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import { InteractiveVideoComponent } from '@interactive-video-labs/angular';
import lessonConfig from '../../lesson.cues.json';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, InteractiveVideoComponent], // Use CommonModule for NgIf
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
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
const mainCode =`import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';

bootstrapApplication(AppComponent).catch((err) => console.error(err));
`
  return {
    'src/app.component.ts': angularCode,
    'src/main.ts': mainCode,
  };
}