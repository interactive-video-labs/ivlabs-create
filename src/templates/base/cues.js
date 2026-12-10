export function getCuesFile({ projectName }) {
  const cuesConfig = {
    videoUrl: 'https://interactive-video-labs.github.io/assets/sample-video.mp4',
    cues: [
      {
        id: 'intro',
        time: 2,
        label: 'Introduction',
        payload: {
          message: `Welcome to ${projectName}!`,
        },
      },
      {
        id: 'segmentChange',
        time: 10,
        label: 'Choose Example Depth',
        payload: {
          interaction: {
            type: 'choice-video-segment-change',
            title: 'Choose your path',
            description: 'Select an example matching your experience level.',
            question: 'Which walkthrough would you like to see?',
            options: [
              {
                level: 'Beginner',
                video: 'https://interactive-video-labs.github.io/assets/sample-interaction-1.mp4',
              },
              {
                level: 'Advanced',
                video: 'https://interactive-video-labs.github.io/assets/sample-interaction-2.mp4',
              },
            ],
          },
        },
      },
    ],
  };

  return `${JSON.stringify(cuesConfig, null, 2)}\n`;
}