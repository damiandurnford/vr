import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const publicDirectory=fileURLToPath(new URL('../public/',import.meta.url));

test('install metadata includes existing app and iPhone home-screen icons', () => {
  const manifest=JSON.parse(readFileSync(`${publicDirectory}/manifest.webmanifest`,'utf8'));
  assert.equal(manifest.name,'The Lost Kingdom');
  assert.equal(manifest.display,'standalone');
  for (const icon of manifest.icons) assert.ok(existsSync(`${publicDirectory}/${icon.src.replace(/^\//,'')}`),`${icon.src} exists`);
  assert.ok(existsSync(`${publicDirectory}/apple-touch-icon.png`));
  const iconBytes=readFileSync(`${publicDirectory}/apple-touch-icon.png`);
  assert.deepEqual([...iconBytes.subarray(0,8)],[137,80,78,71,13,10,26,10]);
});

test('visible app version comes from package metadata and refresh buttons reload the page', () => {
  const rootDirectory=fileURLToPath(new URL('../',import.meta.url));
  const packageInfo=JSON.parse(readFileSync(`${rootDirectory}/package.json`,'utf8'));
  const viteConfig=readFileSync(`${rootDirectory}/vite.config.js`,'utf8');
  const html=readFileSync(`${rootDirectory}/index.html`,'utf8');
  const main=readFileSync(`${rootDirectory}/src/main.js`,'utf8');
  assert.equal(html.split(`<span class="app-version">v${packageInfo.version}</span>`).length - 1, 2);
  assert.match(viteConfig,/__APP_VERSION__.*appVersion/);
  assert.equal((html.match(/class="app-version"/g) ?? []).length,2);
  assert.equal((html.match(/class="app-refresh"/g) ?? []).length,2);
  assert.doesNotMatch(html,/Field Build/i);
  assert.doesNotMatch(html,/id="interaction-label"/);
  for (const key of ['I','Shift','Space','Q','E','C','1','2']) assert.match(html,new RegExp(`class="button-key">${key}<`));
  assert.match(main,/touchControls\.setInteractLabel\(label\.replace\(' \(E\)',''\),!!label\)/);
  assert.match(main,/e\.code==='KeyQ'/);
  assert.match(main,/e\.code==='KeyE'/);
  assert.match(main,/window\.location\.reload\(\)/);
});
