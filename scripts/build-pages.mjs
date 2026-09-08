import { readFileSync, writeFileSync, existsSync, cpSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
// vinext 1.0.0-beta.5 omits basePath from its two prerender requests.
// Keep this narrow compatibility fix until the pinned framework is upgraded.
const renderer = path.join(root, 'node_modules/vinext/dist/build/prerender.js');
const original = readFileSync(renderer, 'utf8');
const before = 'new Request(`http://localhost${urlPath}`';
const after = 'new Request(`http://localhost${config.basePath || ""}${urlPath}${config.trailingSlash && !urlPath.endsWith("/") ? "/" : ""}`';
if (original.split(before).length !== 3) {
  throw new Error('Prerender implementation changed; review the basePath compatibility fix.');
}
writeFileSync(renderer, original.replaceAll(before, after));
let result;
try {
  result = spawnSync(process.execPath, ['node_modules/vinext/dist/cli.js', 'build'], {
    cwd: root,
    env: { ...process.env, GITHUB_PAGES: 'true' },
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  });
} finally {
  writeFileSync(renderer, original);
}
if (result.error) throw result.error;
process.stdout.write(result.stdout || '');
process.stderr.write(result.stderr || '');
// On Windows, the pinned renderer can hit a libuv shutdown assertion after
// completing every route. Only accept that exact shutdown failure; page
// validation below still fails for missing output. Linux CI requires exit 0.
const windowsShutdownOnly = process.platform === 'win32'
  && /Prerendered 6 routes \(0 skipped\)/.test(result.stdout || '')
  && (result.stdout || '').includes('Build complete.')
  && /Assertion failed: !\(handle->flags & UV_HANDLE_CLOSING\)/.test(result.stderr || '')
  && !(result.stderr || '').includes('Static export failed');
if (result.status !== 0 && !windowsShutdownOnly) process.exit(result.status || 1);

// Pages mounts this directory at /csci384-jupyter-tutorial/ itself.
const output = path.join(root, 'dist/client');
const prefixedAssets = path.join(output, 'csci384-jupyter-tutorial/_next');
if (existsSync(prefixedAssets)) cpSync(prefixedAssets, path.join(output, '_next'), { recursive: true });
for (const route of ['', 'concepts/', 'windows/', 'macos/', 'linux/']) {
  if (!existsSync(path.join(output, route, 'index.html'))) throw new Error(`Missing exported page: ${route}`);
}
writeFileSync(path.join(output, '.nojekyll'), '');
