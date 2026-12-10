function getEntryScriptPath(frontend, lang) {
  if (frontend === 'react') {
    return lang === 'ts' ? './src/main.tsx' : './src/main.jsx';
  }
  if (frontend === 'vue' || frontend === 'svelte' || frontend === 'angular') {
    return lang === 'ts' ? './src/main.ts' : './src/main.js';
  }
  return lang === 'ts' ? './src/main.ts' : './src/main.js';
}

function getMountMarkup(frontend) {
  if (frontend === 'react') {
    return '<div id="root"></div>';
  }
  if (frontend === 'vanilla') {
    return '<div id="player-container"></div>';
  }
  return '<div id="app"></div>';
}

export function getIndexHtml({ projectName, frontend, lang = 'ts' }) {
  const entry = getEntryScriptPath(frontend, lang);
  const mount = getMountMarkup(frontend);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${projectName}</title>
  </head>
  <body>
    ${mount}
    <script type="module" src="${entry}"></script>
  </body>
</html>
`;
}