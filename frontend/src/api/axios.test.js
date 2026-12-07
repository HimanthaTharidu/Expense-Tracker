import assert from 'node:assert/strict';
import { test } from 'node:test';

test('API loads with a saved token and uses the current token for each request', async () => {
  let storedToken = 'saved-token';
  const originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: () => storedToken },
  });

  try {
    const { default: api } = await import('./axios.js');
    const authorizationForRequest = async () => {
      const response = await api.get('/auth/me', {
        adapter: async (config) => ({
          data: config.headers.Authorization,
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        }),
      });
      return response.data;
    };

    assert.equal(await authorizationForRequest(), 'Bearer saved-token');
    storedToken = 'new-login-token';
    assert.equal(await authorizationForRequest(), 'Bearer new-login-token');

    for (const emptyToken of [null, '', 'undefined', 'null']) {
      storedToken = emptyToken;
      assert.equal(await authorizationForRequest(), undefined);
    }
  } finally {
    if (originalStorage) {
      Object.defineProperty(globalThis, 'localStorage', originalStorage);
    } else {
      delete globalThis.localStorage;
    }
  }
});
