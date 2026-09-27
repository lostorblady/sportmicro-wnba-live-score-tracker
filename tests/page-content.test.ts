import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

test('README includes Sportmicro and setup guidance', () => {
  const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');
  assert.match(readme, /Sportmicro/);
  assert.match(readme, /npm run dev/);
  assert.match(readme, /SPORTMICRO_API_KEY/);
});
