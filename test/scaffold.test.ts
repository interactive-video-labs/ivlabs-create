import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { resolveConfig } from '../src/cli/prompts.js';
import { scaffoldProject } from '../src/scaffold/index.js';

describe('resolveConfig', () => {
  it('uses TypeScript for Angular even when JavaScript is requested', async () => {
    const config = await resolveConfig({
      projectName: 'angular-test',
      frontend: 'angular',
      lang: 'js',
      pm: 'pnpm',
      backend: 'none',
    });

    expect(config.frontend).toBe('angular');
    expect(config.lang).toBe('ts');
  });
});

describe('scaffoldProject', () => {
  it('creates a React TypeScript project with a FastAPI backend', () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ivlabs-create-'));
    const projectDir = path.join(tempDir, 'test-lesson');

    try {
      scaffoldProject(projectDir, {
        projectName: 'test-lesson',
        frontend: 'react',
        lang: 'ts',
        backend: 'fastapi',
      });

      expect(fs.existsSync(path.join(projectDir, '.env.example'))).toBe(true);
      expect(fs.existsSync(path.join(projectDir, 'lesson.cues.json'))).toBe(true);
      expect(fs.existsSync(path.join(projectDir, 'frontend', 'src', 'App.tsx'))).toBe(true);
      expect(fs.existsSync(path.join(projectDir, 'frontend', 'src', 'main.tsx'))).toBe(true);
      expect(fs.existsSync(path.join(projectDir, 'frontend', 'package.json'))).toBe(true);
      expect(fs.existsSync(path.join(projectDir, 'backend', 'main.py'))).toBe(true);
      expect(fs.existsSync(path.join(projectDir, 'backend', 'pyproject.toml'))).toBe(true);

      const frontendPackage = JSON.parse(
        fs.readFileSync(path.join(projectDir, 'frontend', 'package.json'), 'utf8')
      );
      expect(frontendPackage.name).toBe('test-lesson-frontend');
      expect(frontendPackage.dependencies['@interactive-video-labs/core']).toBe('latest');
      expect(frontendPackage.dependencies['@interactive-video-labs/react']).toBe('latest');
      expect(frontendPackage.devDependencies.typescript).toBe('^5.7.0');

      const backendManifest = fs.readFileSync(
        path.join(projectDir, 'backend', 'pyproject.toml'),
        'utf8'
      );
      expect(backendManifest).toContain('interactive-video-labs-fastapi = "*"');

      const appSource = fs.readFileSync(
        path.join(projectDir, 'frontend', 'src', 'App.tsx'),
        'utf8'
      );
      expect(appSource).toContain('export function App()');
      expect(appSource).toContain('<InteractiveVideo');

      const backendSource = fs.readFileSync(
        path.join(projectDir, 'backend', 'main.py'),
        'utf8'
      );
      expect(backendSource).toContain('app = FastAPI(title="test-lesson Backend")');
      expect(backendSource).toContain('@app.get("/health")');
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('uses the Svelte InteractiveVideo package as an action', () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ivlabs-create-'));
    const projectDir = path.join(tempDir, 'test-svelte');

    try {
      scaffoldProject(projectDir, {
        projectName: 'test-svelte',
        frontend: 'svelte',
        lang: 'ts',
        backend: 'none',
      });

      const appSource = fs.readFileSync(
        path.join(projectDir, 'frontend', 'src', 'App.svelte'),
        'utf8'
      );
      expect(appSource).toContain('videoUrl: lessonConfig.videoUrl');
      expect(appSource).not.toContain('<InteractiveVideo');
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
