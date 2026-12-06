import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

describe('Render Deployment & Docker Configuration Integrity', () => {
  it('includes a valid multi-stage production Dockerfile at repository root', () => {
    const dockerfilePath = path.join(ROOT, 'Dockerfile');
    expect(fs.existsSync(dockerfilePath)).toBe(true);

    const content = fs.readFileSync(dockerfilePath, 'utf8');
    expect(content).toContain('FROM node:22-bookworm-slim AS builder');
    expect(content).toContain('RUN npm ci --include=dev');
    expect(content).toContain('RUN npm run build');
    expect(content).toContain('FROM node:22-bookworm-slim AS runner');
    expect(content).toContain('PLATFORM_DEFAULT_CURRENCY=YER');
    expect(content).toContain('PLATFORM_DEFAULT_COMMISSION_PERCENT=10');
    expect(content).toContain('CMD ["npm", "run", "start"]');
  });

  it('includes .dockerignore excluding .next, node_modules, and secrets', () => {
    const dockerignorePath = path.join(ROOT, '.dockerignore');
    expect(fs.existsSync(dockerignorePath)).toBe(true);

    const content = fs.readFileSync(dockerignorePath, 'utf8');
    expect(content).toContain('node_modules');
    expect(content).toContain('.next');
    expect(content).toContain('.env');
  });

  it('keeps render.yaml configured with healthCheckPath and YER defaults', () => {
    const renderYamlPath = path.join(ROOT, 'render.yaml');
    expect(fs.existsSync(renderYamlPath)).toBe(true);

    const content = fs.readFileSync(renderYamlPath, 'utf8');
    expect(content).toContain('healthCheckPath: /api/health');
    expect(content).toContain('value: YER');
  });
});
