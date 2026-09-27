import test from 'node:test';
import assert from 'node:assert/strict';
import { SportmicroClient, SportmicroApiError, normalizeApiError } from '../lib/sportmicro/client.ts';

test('SportmicroClient throws a clear error when the API key is missing', async () => {
  const client = new SportmicroClient({ apiKey: undefined });
  await assert.rejects(() => client.get('/matches-live'), (error: unknown) => {
    return error instanceof SportmicroApiError && error.message.includes('Missing SPORTMICRO_API_KEY');
  });
});

test('normalizeApiError preserves sportmicro failures', () => {
  const error = new SportmicroApiError('bad', 502, { reason: 'upstream' });
  assert.deepEqual(normalizeApiError(error), {
    message: 'bad',
    status: 502,
    details: { reason: 'upstream' }
  });
});
