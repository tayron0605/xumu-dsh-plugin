import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const inject = ['webServer'];

const PACKAGE_ROOT = fileURLToPath(new URL('.', import.meta.url));
const GAME_ROOT = join(PACKAGE_ROOT, 'game');
const ROUTE = '/xumu-game';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.wasm': 'application/wasm',
  '.map': 'application/json; charset=utf-8',
};

const errorResponse = (status, message) =>
  new Response(message, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'x-content-type-options': 'nosniff' },
  });

const resource = async (request) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url).pathname);
  } catch {
    return errorResponse(400, 'Bad request');
  }
  if (pathname !== ROUTE && !pathname.startsWith(ROUTE + '/')) {
    return errorResponse(404, 'Not found');
  }
  let rel = pathname.slice(ROUTE.length).replace(/^\/+/, '');
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const target = resolve(GAME_ROOT, normalize(rel));
  const within = target === GAME_ROOT || target.startsWith(GAME_ROOT + sep);
  if (!within) return errorResponse(403, 'Forbidden');
  let info;
  try {
    info = await stat(target);
  } catch {
    return errorResponse(404, 'Not found');
  }
  if (!info.isFile()) return errorResponse(404, 'Not found');
  const body = await readFile(target);
  const type = MIME[extname(target).toLowerCase()] || 'application/octet-stream';
  const immutable =
    target.includes(`${sep}assets${sep}`) ||
    target.includes(`${sep}models${sep}`) ||
    target.includes(`${sep}audio${sep}`);
  return new Response(body, {
    status: 200,
    headers: {
      'content-type': type,
      'content-length': String(body.byteLength),
      'cache-control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache',
      'x-content-type-options': 'nosniff',
    },
  });
};

export function apply(ctx) {
  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: ROUTE,
        resource,
      }),
    'xumu-game: static route',
  );
}
