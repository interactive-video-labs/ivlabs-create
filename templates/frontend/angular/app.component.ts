import { Component } from '@angular/core';
import { LocalStorageDecisionAdapter } from '@interactive-video-labs/core';
import lessonConfig from '../lesson.cues.json';

@Component({
  selector: 'app-root',
  template: `
    <main>
      <h1>__PROJECT_NAME__</h1>
      <ivlabs-player
        [videoUrl]="videoUrl"
        [cues]="cues"
        [decisionAdapter]="decisionAdapter"
      ></ivlabs-player>
    </main>
  `,
})
export class AppComponent {
  videoUrl = lessonConfig.videoUrl;
  cues = lessonConfig.cues;
  decisionAdapter = new LocalStorageDecisionAdapter();
}