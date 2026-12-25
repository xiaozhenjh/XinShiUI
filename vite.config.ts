import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import fs from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';

const DOC_ROOT = path.resolve(__dirname, 'doc');

function collectMarkdownFiles(dir: string, baseDir = dir): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(fullPath, baseDir));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(path.relative(baseDir, fullPath).replace(/\\/g, '/'));
    }
  }
  return results;
}

function createMarkdownMiddleware() {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
      return next();
    }

    const pathname = decodeURIComponent(req.url.split('?')[0]);
    if (!pathname.endsWith('.md')) {
      return next();
    }

    let relPath: string | null = null;
    if (pathname === '/doc.md') {
      relPath = 'index.md';
    } else if (pathname === '/doc/components.md') {
      relPath = 'components/index.md';
    } else if (pathname.startsWith('/doc/')) {
      relPath = pathname.slice('/doc/'.length);
    }

    if (!relPath) {
      return next();
    }

    const targetPath = path.resolve(DOC_ROOT, relPath);

    if (!targetPath.startsWith(DOC_ROOT + path.sep) && targetPath !== DOC_ROOT) {
      res.statusCode = 403;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Forbidden');
      return;
    }

    if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Markdown document not found');
      return;
    }

    const content = fs.readFileSync(targetPath, 'utf-8');
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.end(req.method === 'HEAD' ? undefined : content);
  };
}

function xinshiDocPlugin(): Plugin {
  return {
    name: 'xinshi-doc-markdown',
    configureServer(server) {
      server.middlewares.use(createMarkdownMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createMarkdownMiddleware());
    },
    generateBundle() {
      const files = collectMarkdownFiles(DOC_ROOT);
      for (const relPath of files) {
        const content = fs.readFileSync(path.join(DOC_ROOT, relPath), 'utf-8');
        this.emitFile({
          type: 'asset',
          fileName: `doc/${relPath}`,
          source: content,
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), xinshiDocPlugin()],
  resolve: {
    alias: {
      '@xinshi-ui': path.resolve(__dirname, './lib/index.tsx'),
      '@ncs-ui': path.resolve(__dirname, './lib/index.tsx'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  build: {
    outDir: 'dist',
    emptyOutDir: false,
  },
});
