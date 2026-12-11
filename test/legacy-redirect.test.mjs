import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');

test('admin entry points leave the old Google app and vendor hashes stay', () => {
  const index = read('index.html');
  const legacy = read('legacy-google.html');
  const auth = read('auth.js');
  const setup = read('account-setup.html');
  assert.match(index, /#\(\?:v\|pv\|cv\)/);
  assert.match(index, /storybookescapes\.github\.io\/maintenance\/legacy-google\.html/);
  assert.match(index, /storybook-webhook\.vercel\.app\/maintenance\//);
  assert.equal(index.includes('Use the existing Google portal'), false);
  assert.equal(index.includes('accounts.google.com'), false);
  assert.match(legacy, /#\(\?:v\|pv\|cv\)/);
  assert.match(legacy, /storybook-webhook\.vercel\.app\/maintenance\//);
  assert.equal(legacy.includes('accounts.google.com'), false);
  assert.equal(legacy.includes('id="view-today"'), false);
  assert.match(auth, /storybookescapes\.github\.io/);
  assert.match(auth, /storybook-webhook\.vercel\.app\/maintenance\//);
  assert.match(auth, /#v\//);
  assert.match(auth, /#pv\//);
  assert.match(auth, /#cv\//);
  assert.equal(auth.includes('accounts.google.com'), false);
  assert.equal(auth.includes('google.accounts'), false);
  assert.match(setup, /storybook-webhook\.vercel\.app\/maintenance\//);
  assert.equal(setup.includes('accounts.google.com'), false);
  assert.equal(read('account-setup.js').includes('accounts.google.com'), false);
});
