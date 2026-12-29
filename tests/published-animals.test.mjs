import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requirePackage = createRequire(import.meta.url);
function loadApp({ env = {}, fetch = () => { throw new Error('Unexpected fetch'); }, catalogue } = {}) {
  const loaded = {};
  function load(relative) {
    if (loaded[relative]) return loaded[relative];
    const filename = path.join(project, relative);
    const source = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
    const testModule = { exports: {} };
    vm.runInNewContext(source, {
      module: testModule, exports: testModule.exports, process: { env }, URL, AbortSignal, Response, console,
      fetch,
      require: (id) => {
        if (id === 'next/server') return { connection: async () => {} };
        if (id === 'react') return { ...requirePackage('react'), cache: (fn) => fn };
        if (id === '@/lib/published-animals' && catalogue) return { getWebsiteAnimals: async () => catalogue };
        if (id.startsWith('@/public/photos/')) return { src: `/_next/static/media/${path.basename(id)}.contenthash`, width: 1000, height: 1000 };
        if (id.startsWith('@/')) {
          const base = id.slice(2);
          return load(fs.existsSync(path.join(project, `${base}.ts`)) ? `${base}.ts` : `${base}.tsx`);
        }
        return requirePackage(id);
      },
    }, { filename });
    return loaded[relative] = testModule.exports;
  }
  return load;
}
const profile = { slug: 'glinda', name: 'Glinda', kind: 'Calf', status: 'Sold', sex: 'Heifer', birthDate: '10/27/2026', color: 'Red', description: 'The approved public description.', image: '/photos/Glinda.jpeg' };
const config = { HERDMIND_ANIMALS_URL: 'https://herdmind.example/api/integrations/cmcc/animals', HERDMIND_WEBSITE_TOKEN: 'w'.repeat(40), NODE_ENV: 'production' };

test('older Hermione publication cannot restore retained wording or overwrite other updates', async () => {
  const description = 'A 75% Highland retained heifer calf with a distinctive yellow panda face.';
  const lib = loadApp({ env: config, fetch: async () => Response.json({ schemaVersion: 1, animals: [{ ...profile, slug: 'hermione', name: 'Hermione', status: 'Available', description, image: '/photos/new-hermione.jpeg' }] }) })('lib/published-animals.ts');
  const animal = (await lib.getWebsiteAnimals()).find((entry) => entry.slug === 'hermione');
  assert.equal(animal.description, 'A 75% Highland heifer calf with a distinctive yellow panda face.');
  assert.equal(animal.image, '/photos/new-hermione.jpeg');
  assert.equal(animal.status, 'Available');
});

test('published Sold status replaces local availability while retaining other profiles', () => {
  const lib = loadApp()('lib/published-animals.ts');
  const result = lib.mergePublishedAnimals([{ ...profile, status: 'Available' }, { ...profile, slug: 'rebel', kind: 'Herd', status: 'Retained' }], [lib.parsePublishedAnimal(profile)]);
  assert.equal(result.find((animal) => animal.slug === 'glinda').status, 'Sold');
  assert.equal(result.length, 2);
});
test('public parsing never includes buyer details or private notes', () => {
  const result = loadApp()('lib/published-animals.ts').parsePublishedAnimal({ ...profile, sold_to: 'PRIVATE BUYER', dna_notes: 'PRIVATE NOTES', purchase_price: 12345 });
  assert.equal(result.sold_to, undefined);
  assert.equal(result.dna_notes, undefined);
  assert.equal(result.purchase_price, undefined);
});
test('invalid URLs and duplicate profile slugs fail closed', () => {
  const lib = loadApp()('lib/published-animals.ts');
  assert.throws(() => lib.parsePublishedAnimal({ ...profile, image: 'https://private.example/photo.jpg' }));
  assert.throws(() => lib.parsePublishedAnimal({ ...profile, slug: '../secret' }));
  assert.throws(() => lib.mergePublishedAnimals([], [profile, profile]));
});
test('published new animals are added without a code deployment', async () => {
  let options;
  const lib = loadApp({ env: config, fetch: async (_url, value) => { options = value; return Response.json({ schemaVersion: 1, animals: [{ ...profile, slug: 'new-lamb', kind: 'Lamb' }] }); } })('lib/published-animals.ts');
  const animals = await lib.getWebsiteAnimals();
  assert.equal(animals.find((animal) => animal.slug === 'new-lamb').kind, 'Lamb');
  assert.equal(options.headers.Authorization, `Bearer ${config.HERDMIND_WEBSITE_TOKEN}`);
  assert.equal(options.cache, "no-store");
  assert.equal(options.next, undefined);
});
test('configured feed failures never revert a sold animal to local Available data', async () => {
  const lib = loadApp({ env: config, fetch: async () => Response.json({}, { status: 503 }) })('lib/published-animals.ts');
  await assert.rejects(lib.getWebsiteAnimals());
});
test('a malformed feed is rejected instead of silently using partial data', async () => {
  const lib = loadApp({ env: config, fetch: async () => Response.json({ schemaVersion: 1, animals: [{ ...profile, status: 'Invalid' }] }) })('lib/published-animals.ts');
  await assert.rejects(lib.getWebsiteAnimals());
});
test('unconfigured website preserves all existing local animals', async () => {
  const load = loadApp();
  const animals = await load('lib/published-animals.ts').getWebsiteAnimals();
  assert.equal(animals.length, load('data/animals.ts').animals.length);
});
test('sold profile renders its banner and pedigree with no purchase inquiry button', async () => {
  const load = loadApp({ catalogue: [{ ...profile, sire: 'Rebel', dam: 'Louis' }] });
  const page = await load('app/animals/[slug]/page.tsx').default({ params: Promise.resolve({ slug: 'glinda' }) });
  const html = renderToStaticMarkup(page);
  assert.match(html, /detail-sold-banner[^>]*>Sold/);
  assert.match(html, /Rebel/);
  assert.match(html, /Louis/);
  assert.doesNotMatch(html, /Inquire About Glinda/);
  assert.doesNotMatch(html, /Interested in welcoming/);
});
test('newly published profile renders even when absent from static params', async () => {
  const load = loadApp({ catalogue: [{ ...profile, slug: 'new-calf', name: 'New Calf', status: 'Available', price: 'Inquire for individual pricing' }] });
  const page = await load('app/animals/[slug]/page.tsx').default({ params: Promise.resolve({ slug: 'new-calf' }) });
  const html = renderToStaticMarkup(page);
  assert.match(html, /Interested in welcoming New Calf to your farm/);
  assert.match(html, /Inquire About New Calf/);
  assert.doesNotMatch(html, /<dt>Price<\/dt>/);
  assert.doesNotMatch(html, /Inquire for individual pricing/);
});

test('Blanche stays removed from local and published catalogues while Rose remains', async () => {
  const local = await loadApp()('lib/published-animals.ts').getWebsiteAnimals();
  assert.equal(local.some((animal) => animal.slug === 'blanche'), false);
  assert.equal(local.some((animal) => animal.slug === 'rose'), true);
  const lib = loadApp({ env: config, fetch: async () => Response.json({ schemaVersion: 1, animals: [{ ...profile, slug: 'blanche', name: 'Blanche' }] }) })('lib/published-animals.ts');
  const published = await lib.getWebsiteAnimals();
  assert.equal(published.some((animal) => animal.slug === 'blanche'), false);
  assert.equal(published.some((animal) => animal.slug === 'rose'), true);
});

test('Toni lists Fendi from published parentage without a separate offspring entry', async () => {
  const catalogue = [
    { ...profile, slug: 'toni', name: 'Toni', kind: 'Herd', status: 'Retained' },
    { ...profile, slug: 'fendi', name: 'Fendi', dam: 'Toni' },
  ];
  const page = await loadApp({ catalogue })('app/animals/[slug]/page.tsx').default({ params: Promise.resolve({ slug: 'toni' }) });
  const html = renderToStaticMarkup(page);
  assert.match(html, /Offspring/);
  assert.match(html, /href="\/animals\/fendi"/);
});

test('offspring already entered manually are not listed twice', async () => {
  const catalogue = [
    { ...profile, slug: 'lil-sherm', name: 'Lil Sherm', kind: 'Herd', status: 'Retained', offspring: ['Billie'] },
    { ...profile, slug: 'billie', name: 'Billie', dam: 'Lil Sherm' },
  ];
  const page = await loadApp({ catalogue })('app/animals/[slug]/page.tsx').default({ params: Promise.resolve({ slug: 'lil-sherm' }) });
  const html = renderToStaticMarkup(page);
  assert.equal((html.match(/href="\/animals\/billie"/g) || []).length, 1);
});

test('current breeding cattle have confirmed results while the five calves retain individual results', async () => {
  const load = loadApp();
  const local = load('data/animals.ts').animals;
  const lib = load('lib/published-animals.ts');
  const result = lib.mergePublishedAnimals(local, local.map((animal) => ({ ...animal, chondroStatus: 'Pending confirmation' })));
  for (const animal of local.filter((entry) => entry.kind === 'Herd')) {
    const expected = animal.sex === 'Bull' ? 'Chondro positive — confirmed' : 'Chondro negative — confirmed';
    assert.equal(animal.chondroStatus, expected);
    assert.equal(result.find((entry) => entry.slug === animal.slug).chondroStatus, expected);
  }
  const unchanged = lib.mergePublishedAnimals(local, []);
  for (const slug of ['stetson', 'billie', 'glinda', 'fendi', 'hermione']) {
    const calf = local.find((animal) => animal.slug === slug);
    assert.equal(unchanged.find((animal) => animal.slug === slug).chondroStatus, calf.chondroStatus);
    assert.equal(unchanged.find((animal) => animal.slug === slug).geneticTesting, calf.geneticTesting);
    assert.equal(result.find((animal) => animal.slug === slug).chondroStatus, 'Pending confirmation');
  }
  const future = { ...profile, slug: 'future-bull', kind: 'Herd', sex: 'Bull', chondroStatus: 'Untested' };
  assert.equal(lib.mergePublishedAnimals([], [future])[0].chondroStatus, 'Untested');
});

test('flock pedigree is temporarily hidden even when parent details exist', async () => {
  const animal = { ...profile, slug: 'dorthy', name: 'Dorthy', kind: 'Flock', status: 'Retained', sire: 'Saved sire', dam: 'Saved dam' };
  const page = await loadApp({ catalogue: [animal] })('app/animals/[slug]/page.tsx').default({ params: Promise.resolve({ slug: 'dorthy' }) });
  const html = renderToStaticMarkup(page);
  assert.doesNotMatch(html, /Pedigree|Saved sire|Saved dam/);
  assert.match(html, /Dorthy/);
});

test('known herd result renders even when the incoming profile omits chondro status', async () => {
  const animal = { ...profile, slug: 'rebel', name: 'Rebel', kind: 'Herd', sex: 'Bull', status: 'Retained' };
  const page = await loadApp({ catalogue: [animal] })('app/animals/[slug]/page.tsx').default({ params: Promise.resolve({ slug: 'rebel' }) });
  const html = renderToStaticMarkup(page);
  assert.match(html, /Chondro status/);
  assert.match(html, /Chondro positive — confirmed/);
  assert.match(html, /Pedigree/);
});
