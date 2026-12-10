import fs from 'node:fs';
import path from 'node:path';

export function writeFilesMap(destDir, filesMap) {
  if (!filesMap) return;

  for (const [relPath, content] of Object.entries(filesMap)) {
    if (content == null) continue;
    const fullPath = path.join(destDir, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
  }
}