import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
const testDirectory = path.dirname(fileURLToPath(import.meta.url));

function app(env = {}, fetch = () => { throw new Error('Unexpected upstream request'); }) {
  const cache = {};
  function load(relative) {
    if (cache[relative]) return cache[relative];
    const filename = path.join(testDirectory, '..', relative);
    const source = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
    const testModule = { exports: {} };
    vm.runInNewContext(source, {
      exports: testModule.exports, module: testModule,
      require: (id) => load(`${id.replace('@/', '')}.ts`),
      process: { env }, Buffer, Response, AbortSignal, URL, fetch,
      console: { error() {} },
    }, { filename });
    return cache[relative] = testModule.exports;
  }
  return { route: load('app/api/interest-list/route.ts'), validation: load('lib/interest-validation.ts'), integration: load('lib/interest-integration.ts') };
}
const config = { HERDMIND_INTEREST_URL: 'https://herdmind.example/api/integrations/cmcc/interests', HERDMIND_INTEREST_TOKEN: 't'.repeat(40), NODE_ENV: 'production' };
const input = { id: '1c99683e-b6c4-4c66-b79c-52f9121a0bb1', name: 'A Family', email: 'family@example.com', phone: '', livestock: 'Sheep', preferredSex: 'Ewe', timeframe: 'Spring 2027', notes: 'Fleece quality', website: '' };
function request(body = input, origin = 'https://farm.example') {
  return new Request('https://farm.example/api/interest-list', { method: 'POST', headers: { host: 'farm.example', origin, 'content-type': 'application/json' }, body: JSON.stringify(body) });
}

test('rejects cross-site submissions before contacting HerdMind', async () => {
  assert.equal((await app(config).route.POST(request(input, 'https://other.example'))).status, 403);
});
test('unconfigured integration fails without pretending to save a submission', async () => {
  const response = await app().route.POST(request());
  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, undefined);
});
test('only server-validated fields and a private token go to HerdMind', async () => {
  let upstream;
  const { route } = app(config, async (url, options) => {
    upstream = { url, options };
    return Response.json({ ok: true, id: input.id });
  });
  const response = await route.POST(request({ ...input, owner_id: 'attacker-selected-farm' }));
  assert.equal(response.status, 200);
  assert.equal(upstream.options.headers.Authorization, `Bearer ${config.HERDMIND_INTEREST_TOKEN}`);
  assert.equal(JSON.parse(upstream.options.body).owner_id, undefined);
  assert.equal(JSON.parse(upstream.options.body).website, undefined);
  assert.deepEqual(await response.json(), { ok: true });
});
test('invalid sex selections and oversized notes are rejected', async () => {
  assert.equal((await app(config).route.POST(request({ ...input, preferredSex: 'Heifer' }))).status, 400);
  assert.equal((await app(config).route.POST(request({ ...input, notes: 'a'.repeat(3001) }))).status, 400);
});
test('oversized request bodies are stopped', async () => {
  assert.equal((await app(config).route.POST(request({ ...input, notes: 'a'.repeat(17000) }))).status, 413);
});
test('upstream failure or mismatched receipt never produces a success confirmation', async () => {
  for (const upstream of [Response.json({ error: 'Unavailable' }, { status: 503 }), Response.json({ ok: true, id: 'wrong-id' })]) {
    const response = await app(config, async () => upstream).route.POST(request());
    assert.equal(response.status, 503);
    assert.equal((await response.json()).ok, undefined);
  }
});
test('HerdMind rate limit is shown without revealing upstream details', async () => {
  const response = await app(config, async () => Response.json({}, { status: 429 })).route.POST(request());
  assert.equal(response.status, 429);
});
test('production integration requires HTTPS and a sufficiently long token', () => {
  assert.equal(app({ ...config, HERDMIND_INTEREST_URL: 'http://herdmind.example' }).integration.interestIntegration(), null);
  assert.equal(app({ ...config, HERDMIND_INTEREST_TOKEN: 'short' }).integration.interestIntegration(), null);
});

test('both species and optional preferences arrive as readable HerdMind notes', async () => {
  let saved;
  const { route } = app(config, async (_url, options) => {
    saved = JSON.parse(options.body);
    return Response.json({ ok: true, id: input.id });
  });
  const response = await route.POST(request({ ...input, livestock: 'Both', preferredSex: 'No preference', timeframe: 'Just exploring', cattleTypes: ['Heifers', 'Steers'], cattleChondro: ['Chondro negative'], sheepTypes: ['Ewes'], contactTiming: ['Contact me as matching animals become available'] }));
  assert.equal(response.status, 200);
  assert.equal(saved.livestock, 'Both');
  assert.match(saved.notes, /Cattle types: Heifers, Steers/);
  assert.match(saved.notes, /Chondro preference: Chondro negative/);
  assert.match(saved.notes, /Sheep types: Ewes/);
  assert.match(saved.notes, /When to contact: Contact me as matching animals become available/);
  assert.match(saved.notes, /Fleece quality/);
});
test('rejects invalid or incompatible detailed choices', async () => {
  for (const details of [{ cattleTypes: ['Heifers'] }, { sheepTypes: ['Unknown'] }, { sheepTypes: 'Ewes' }]) {
    assert.equal((await app(config).route.POST(request({ ...input, ...details }))).status, 400);
  }
});
test('phone contact requires a number and contact timing has one choice', async () => {
  assert.equal((await app(config).route.POST(request({ ...input, contactMethod: ['Text'] }))).status, 400);
  assert.equal((await app(config).route.POST(request({ ...input, contactTiming: ['Contact me now', 'Contact me as matching animals become available'] }))).status, 400);
  const { validation } = app(config);
  assert.ok(validation.validateInterest({ ...input, livestock: 'Both', preferredSex: 'No preference', timeframe: 'Just exploring', notes: '' }));
});

test('accepts phone-only and email-only contacts, but never no contact', async () => {
  const { validation } = app(config);
  assert.ok(validation.validateInterest({ ...input, email: '', phone: '(870) 555-0123' }));
  assert.ok(validation.validateInterest({ ...input, phone: '' }));
  assert.equal(validation.validateInterest({ ...input, email: '', phone: '' }), null);
  assert.equal(validation.validateInterest({ ...input, email: '', phone: '   ' }), null);
  assert.equal(validation.validateInterest({ ...input, email: '', phone: 'not a phone' }), null);
  assert.equal(validation.validateInterest({ ...input, email: 'invalid', phone: '(870) 555-0123' }), null);
  assert.equal(validation.validateInterest({ ...input, email: '', phone: '(870) 555-0123', contactMethod: ['Email'] }), null);
});
test('phone-only submission is forwarded and confirmed', async () => {
  let saved;
  const { route } = app(config, async (_url, options) => {
    saved = JSON.parse(options.body);
    return Response.json({ ok: true, id: input.id });
  });
  assert.equal((await route.POST(request({ ...input, email: '', phone: '(870) 555-0123', contactMethod: ['Text'] }))).status, 200);
  assert.equal(saved.email, '');
  assert.equal(saved.phone, '(870) 555-0123');
});
