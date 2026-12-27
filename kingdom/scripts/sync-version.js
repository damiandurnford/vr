import { readFileSync, writeFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const html = readFileSync('index.html', 'utf8');
const updated = html.replace(/<span class="app-version">[^<]*<\/span>/g,
  `<span class="app-version">v${version}</span>`);
if (updated !== html) writeFileSync('index.html', updated);
