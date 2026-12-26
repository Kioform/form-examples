import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { test } from 'node:test';

test('native form markup and isolated mock submission', async (t) => {
  const child = spawn(process.execPath, ['mock-server.mjs'], {
    cwd: new URL('..', import.meta.url), env: {...process.env, PORT: '0'},
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  t.after(() => child.kill());
  const [startup] = await once(child.stdout, 'data');
  const origin = String(startup).match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
  assert.ok(origin, 'loopback mock started');
  const page = await (await fetch(origin)).text();
  assert.match(page, /<form action="\/submit" method="post">/);
  assert.doesNotMatch(page, /<script\b/i);
  for (const field of ['name', 'email', 'message']) {
    assert.match(page, new RegExp('name="' + field + '"[^>]*required'));
    assert.match(page, new RegExp('for="' + field + '"'));
  }
  assert.match(page, /name="email" type="email"/);
  assert.match(page, /name="website_url"[^>]*hidden/);
  const values = {name: 'Local Test', email: 'demo@example.invalid', message: 'Mock only'};
  const send = (fields) => fetch(origin + '/submit', {
    method: 'POST', body: new URLSearchParams(fields),
  });
  const response = await send(values);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Nothing was stored or emailed/);
  for (const fields of [
    {...values, website_url: 'bot'}, {...values, email: 'invalid'}, {...values, message: ''},
  ]) assert.equal((await send(fields)).status, 400);
});
