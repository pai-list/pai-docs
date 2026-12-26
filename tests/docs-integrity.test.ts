import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..');

describe('pai-docs integrity', () => {
  it('enables strict dead-link checking and force-dark mode', () => {
    const config = fs.readFileSync(path.join(ROOT, 'docs/.vitepress/config.ts'), 'utf8');
    expect(config).toContain('ignoreDeadLinks: false');
    expect(config).toContain("appearance: 'force-dark'");
    expect(config).toContain('locales: {');
  });

  it('serves llm.txt and robots.txt from docs/public/', () => {
    expect(fs.existsSync(path.join(ROOT, 'docs/public/llm.txt'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'docs/public/robots.txt'))).toBe(true);
  });

  it('provides quad-lingual landing pages and HomeHero translations', () => {
    for (const rel of ['docs/index.md', 'docs/ar/index.md', 'docs/zh/index.md', 'docs/hi/index.md']) {
      expect(fs.existsSync(path.join(ROOT, rel))).toBe(true);
    }
    const hero = fs.readFileSync(path.join(ROOT, 'docs/.vitepress/theme/HomeHero.vue'), 'utf8');
    expect(hero).toContain('useData');
    expect(hero).toContain('ابدأ البناء');
    expect(hero).toContain('开始构建');
    expect(hero).toContain('निर्माण शुरू करें');
  });
});
