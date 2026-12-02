import test from 'node:test';
import assert from 'node:assert/strict';

const workerUrl = new URL('../sw.js', import.meta.url);

async function loadWorker({ network, cached = null }) {
  const listeners = {};
  const puts = [];
  const cache = {
    addAll: async () => {},
    put: async (request, response) => {
      puts.push({ url: request.url || String(request), status: response.status });
    },
  };
  const location = new URL('https://aariv.me/formbridge/sw.js');
  globalThis.self = {
    location: { origin: location.origin, href: location.href },
    addEventListener(type, listener) {
      listeners[type] = listener;
    },
    skipWaiting() {},
    clients: { claim() {} },
  };
  globalThis.caches = {
    open: async () => cache,
    keys: async () => [],
    delete: async () => true,
    match: async () => cached,
  };
  globalThis.fetch = async () => {
    if (network instanceof Error) throw network;
    return network;
  };
  await import(`${workerUrl.href}?case=${Math.random()}`);
  return { listeners, puts };
}

async function callFetch(worker, url) {
  const request = new Request(url);
  let pending = null;
  worker.listeners.fetch({
    request,
    respondWith(promise) {
      pending = promise;
    },
  });
  return pending ? pending.then((response) => ({ response, intercepted: true })) : { response: null, intercepted: false };
}

test('a fresh network asset wins over a poisoned or stale cached copy', async () => {
  const worker = await loadWorker({
    cached: new Response('poisoned stale copy', { status: 200 }),
    network: new Response('patched network copy', { status: 200 }),
  });
  const result = await callFetch(worker, 'https://aariv.me/formbridge/src/app.js');
  assert.equal(result.intercepted, true);
  assert.equal(await result.response.text(), 'patched network copy');
});

test('an app asset falls back to cache when the network is offline', async () => {
  const worker = await loadWorker({
    cached: new Response('offline cached copy', { status: 200 }),
    network: new Error('offline'),
  });
  const result = await callFetch(worker, 'https://aariv.me/formbridge/src/app.js');
  assert.equal(result.intercepted, true);
  assert.equal(await result.response.text(), 'offline cached copy');
});

test('unlisted same-origin responses are not written into the offline cache', async () => {
  const worker = await loadWorker({
    network: new Response('temporary response', { status: 200 }),
  });
  const result = await callFetch(worker, 'https://aariv.me/formbridge/not-an-app-asset.json');
  assert.equal(result.intercepted, false);
  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.deepEqual(worker.puts, []);
});
