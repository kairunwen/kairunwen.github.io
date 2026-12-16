import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../js/github-stars.js', import.meta.url), 'utf8');
async function check(response, expected) {
  const link = { textContent: 'Code [357⭐]' };
  await runInNewContext(source, {
    document: { getElementById: () => link },
    fetch: async url => {
      assert.equal(url, 'https://api.github.com/repos/kairunwen/Awesome-Robot-Use-Agent');
      if (response instanceof Error) throw response;
      return response;
    }
  });
  assert.equal(link.textContent, expected);
}
for (const count of [0, 4321]) {
  await check({ ok: true, json: async () => ({ stargazers_count: count }) }, `Code [${count}⭐]`);
}
for (const count of [-1, '4321', null, 1.5, undefined]) {
  await check({ ok: true, json: async () => ({ stargazers_count: count }) }, 'Code [357⭐]');
}
await check({ ok: false, status: 403 }, 'Code [357⭐]');
await check(new Error('offline'), 'Code [357⭐]');
await check({ ok: true, json: async () => { throw new Error('invalid JSON'); } }, 'Code [357⭐]');
await runInNewContext(source, { document: { getElementById: () => null } });
console.log('PASS: live counts, zero, invalid data, rate limits and network failures.');
