import { createServer } from 'node:http';

import {
  readFile,
  realpath,
  stat,
} from 'node:fs/promises';

import {
  isAbsolute,
  relative,
  resolve,
  sep,
  extname,
} from 'node:path';

import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { brotliCompress, constants } from 'node:zlib';

const brotli = promisify(brotliCompress);
const compressionOptions = { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } };
const compressedFiles = new Map();

const outputDirectory = fileURLToPath(
  new URL('../out/', import.meta.url),
);

const args = process.argv.slice(2);

const options = {
  port: process.env.PORT || '3000',
  host: '127.0.0.1',
};

for (let index = 0; index < args.length; index += 2) {
  const option = args[index];

  if (
    !['--port', '--host'].includes(option) ||
    !args[index + 1]
  ) {
    console.error(
      'Gunakan: npm start -- --port 3001 --host 127.0.0.1',
    );

    process.exit(1);
  }

  options[option.slice(2)] = args[index + 1];
}

const port = Number(options.port);

if (
  !Number.isInteger(port) ||
  port < 0 ||
  port > 65535
) {
  console.error(
    'Port harus berupa angka 0 sampai 65535.',
  );

  process.exit(1);
}

let outputRoot;

try {
  outputRoot = await realpath(outputDirectory);
  await stat(resolve(outputRoot, 'index.html'));
} catch {
  console.error(
    'Folder out/ belum siap. Jalankan npm run build terlebih dahulu.',
  );

  process.exit(1);
}

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.wasm': 'application/wasm',
  '.mp4': 'video/mp4',
};

function insideOutput(file) {
  const location = relative(outputRoot, file);

  return (
    location !== '..' &&
    !location.startsWith(`..${sep}`) &&
    !isAbsolute(location)
  );
}

const server = createServer(
  async (request, response) => {
    if (
      !['GET', 'HEAD'].includes(request.method)
    ) {
      response.writeHead(405, {
        Allow: 'GET, HEAD',
      });

      response.end();
      return;
    }

    let pathname;

    try {
      pathname = decodeURIComponent(
        new URL(
          request.url || '/',
          'http://localhost',
        ).pathname,
      );

      if (
        pathname.includes('\0') ||
        pathname.includes('\\')
      ) {
        throw new Error('Invalid path');
      }
    } catch {
      response.writeHead(400);
      response.end('Bad request');
      return;
    }

    let file = resolve(
      outputRoot,
      `.${pathname}`,
    );

    if (!insideOutput(file)) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }

    let statusCode = 200;

    try {
      if ((await stat(file)).isDirectory()) {
        file = resolve(file, 'index.html');
      }

      file = await realpath(file);

      if (!insideOutput(file)) {
        response.writeHead(403);
        response.end('Forbidden');
        return;
      }

      if (!(await stat(file)).isFile()) {
        throw new Error('Not a file');
      }
    } catch {
      statusCode = 404;
      file = resolve(outputRoot, '404.html');
    }

    try {
      const versioned = /(?:^|\/)_next\/static\/|(?:^|\/)products\/responsive\/[^/]+-[a-f0-9]{12}\.webp$|(?:^|\/)showcase-optimized\/[^/]+-[a-f0-9]{12}\.glb$/.test(pathname);
      const type = contentTypes[extname(file).toLowerCase()] || 'application/octet-stream';
      const fileStat = await stat(file);
      const compressible = /^(text\/|application\/javascript|application\/json|image\/svg\+xml)/.test(type) && fileStat.size >= 1024;
      const acceptsBrotli = request.headers['accept-encoding']?.split(',').some((coding) => /^br(?:\s*;\s*q=(?!0(?:\.0+)?$)[\d.]+)?$/.test(coding.trim()));
      const useBrotli = compressible && acceptsBrotli;
      const tag = `W/"${fileStat.size.toString(16)}-${Math.trunc(fileStat.mtimeMs).toString(16)}${useBrotli ? '-br' : ''}"`;
      const headers = {
        'Content-Type': type,
        'Cache-Control': statusCode === 200 && versioned ? 'public, max-age=31536000, immutable' : 'no-cache',
        'ETag': tag,
        'X-Content-Type-Options': 'nosniff',
        ...(compressible && { Vary: 'Accept-Encoding' }),
        ...(useBrotli && { 'Content-Encoding': 'br' }),
      };
      if (statusCode === 200 && request.headers['if-none-match']?.split(',').some((item) => item.trim() === tag)) {
        response.writeHead(304, headers);
        response.end();
        return;
      }
      let body;
      if (useBrotli) {
        const key = `${file}:${tag}`;
        if (!compressedFiles.has(key)) {
          if (compressedFiles.size >= 32) compressedFiles.delete(compressedFiles.keys().next().value);
          compressedFiles.set(key, readFile(file).then((bytes) => brotli(bytes, compressionOptions)).catch((error) => {
            compressedFiles.delete(key);
            throw error;
          }));
        }
        body = await compressedFiles.get(key);
      } else {
        body = await readFile(file);
      }

      response.writeHead(statusCode, {
        ...headers,
        'Content-Length': body.length,
      });

      response.end(
        request.method === 'HEAD'
          ? undefined
          : body,
      );
    } catch {
      response.writeHead(404);
      response.end('Not found');
    }
  },
);

server.on('error', (error) => {
  console.error(
    `Preview gagal: ${error.message}`,
  );

  process.exit(1);
});

server.listen(port, options.host, () => {
  const address = server.address();

  const host = options.host.includes(':')
    ? `[${options.host}]`
    : options.host;

  console.log(
    `Kayory.id preview: http://${host}:${address.port}`,
  );
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
