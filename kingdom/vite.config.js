import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Supply a certificate trusted by the headset for local network VR testing.
const { XR_TLS_CERT, XR_TLS_KEY } = process.env;
export default defineConfig(({ mode }) => {
  const localFile = (name) => fileURLToPath(new URL(name, import.meta.url));
  const appVersion = JSON.parse(readFileSync(localFile('package.json'), 'utf8')).version;
  const tls = mode === 'quest'
    ? { cert: readFileSync(localFile('kingdom.pem')), key: readFileSync(localFile('kingdom-key.pem')) }
    : XR_TLS_CERT && XR_TLS_KEY ? { cert: readFileSync(XR_TLS_CERT), key: readFileSync(XR_TLS_KEY) } : undefined;
  return {
    define: { __APP_VERSION__: JSON.stringify(appVersion) },
    build: { rollupOptions: { input: { index: localFile('index.html'), play: localFile('play.html') } } }, server: { https: tls, fs: { deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**'] } },
    preview: { https: tls }
  };
});
