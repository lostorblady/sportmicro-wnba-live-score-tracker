import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

test('README includes Sportmicro and setup guidance', () => {
  const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');
  assert.match(readme, /Sportmicro/);
  assert.match(readme, /npm run dev/);
  assert.match(readme, /SPORTMICRO_API_KEY/);
});

test('theme initialization honors saved choices and safely falls back to device preference', () => {
  const layout = readFileSync(join(process.cwd(), 'app/layout.tsx'), 'utf8');
  const script = layout.match(/__html: `([\s\S]*?)`/);
  assert.ok(script, 'The theme script must run before the page renders');

  for (const scenario of [
    { systemDark: false, saved: null, expected: 'light' },
    { systemDark: true, saved: null, expected: 'dark' },
    { systemDark: false, saved: 'dark', expected: 'dark' },
    { systemDark: true, saved: 'light', expected: 'light' },
    { systemDark: true, saved: 'invalid', expected: 'dark' },
    { systemDark: true, saved: null, blocked: true, expected: 'dark' },
    { systemDark: false, saved: null, blocked: true, expected: 'light' }
  ]) {
    const document = { documentElement: { dataset: {} as Record<string, string> } };
    runInNewContext(script[1], {
      document,
      matchMedia: () => ({ matches: scenario.systemDark }),
      localStorage: {
        getItem: (key: string) => {
          assert.equal(key, 'courtside-theme');
          if (scenario.blocked) throw new Error('Storage unavailable');
          return scenario.saved;
        }
      }
    });
    assert.equal(document.documentElement.dataset.theme, scenario.expected);
  }
});
