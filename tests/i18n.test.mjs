import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../lib/i18n.ts', import.meta.url), 'utf8');
const keys = new Set([...source.matchAll(/^    "((?:[^"\\]|\\.)*)":/gm)].map(match => match[1]));

const files = ['app', 'components', 'lib'].flatMap(folder => readdirSync(new URL(`../${folder}`, import.meta.url), { recursive: true })
  .filter(name => /\.tsx?$/.test(name) && !/i18n\.ts$|^(auth|cripto)/.test(name))
  .map(name => [`${folder}/${name}`, readFileSync(new URL(`../${folder}/${name.replaceAll('\\', '/')}`, import.meta.url), 'utf8')]));

test('every text passed to t() and every API error has an English version', () => {
  assert.ok(keys.size > 100);
  const missing = [];
  for (const [name, code] of files) {
    const used = [
      ...[...code.matchAll(/\bt\(((?:[^()"]|"[^"]*")*)\)/g)].flatMap(call => [...call[1].replace(/\{ \w+:.*$/, '').matchAll(/"([^"]+)"/g)].map(match => match[1])),
      ...[...code.matchAll(/error: ['"]([^'"]+)['"]/g)].map(match => match[1]),
      ...[...code.matchAll(/(?:setError|super|new Error)\(['"]([^'"]+)['"]\)/g)].map(match => match[1]),
    ].filter(text => !/^(new|asc|desc)$/.test(text));
    for (const text of used) if (!keys.has(text) && !name.startsWith('lib/password')) missing.push(`${name}: ${text}`);
  }
  assert.deepEqual(missing, []);
});
