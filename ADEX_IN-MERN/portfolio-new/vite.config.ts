import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import type { Connect, Plugin, PreviewServer, ViteDevServer } from 'vite';
import { getResumeFilename, readResumePdf, resolveResumeLens } from './api/_lib/resumeFiles';

const resumeDownloadMiddleware: Connect.NextHandleFunction = (request, response, next) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  if (url.pathname !== '/api/download-resume') {
    next();
    return;
  }

  if (request.method !== 'GET') {
    response.statusCode = 405;
    response.setHeader('Allow', 'GET');
    response.setHeader('Content-Type', 'application/json');
    response.end(JSON.stringify({ ok: false, error: 'method_not_allowed' }));
    return;
  }

  const lens = resolveResumeLens(url.searchParams.get('lens'));
  void readResumePdf(lens).then((resume) => {
    response.statusCode = 200;
    response.setHeader('Content-Type', 'application/pdf');
    response.setHeader('Content-Disposition', `attachment; filename="${getResumeFilename(lens)}"`);
    response.setHeader('Content-Length', resume.length);
    response.setHeader('Cache-Control', 'private, no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.end(resume);
  }).catch(() => {
    response.statusCode = 503;
    response.setHeader('Content-Type', 'application/json');
    response.end(JSON.stringify({ ok: false, error: 'resume_unavailable' }));
  });
};

function installResumeDownloadMiddleware(server: ViteDevServer | PreviewServer): void {
  server.middlewares.use(resumeDownloadMiddleware);
}

const resumeDownloadPlugin: Plugin = {
  name: 'resume-download-api',
  configureServer: installResumeDownloadMiddleware,
  configurePreviewServer: installResumeDownloadMiddleware,
};

export default defineConfig({
  base: '/adityapratap-singh/',
  plugins: [react(), resumeDownloadPlugin],
  build: {
    outDir: '../client/dist/adityapratap-singh',
    emptyOutDir: true,
    sourcemap: false,
  },
  server: {
    host: true,
  },
  test: {
    include: ['api/**/*.test.ts'],
  },
});
