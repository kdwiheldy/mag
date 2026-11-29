#!/usr/bin/env node
/**
 * Unified Poster Deck & Device-Framer Runtime Server
 * - Serves Posters/ on http://127.0.0.1:4173/
 * - POST /api/export-png  -> Renders every .poster-canvas on the requested page
 *                            at native 1:1 resolution via Playwright and returns PNGs
 *
 * Usage: node Posters/scripts/serve.mjs [port]
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const framerPkg = path.join(rootDir, 'DeviceMockups/framer/package.json');
const layoutsJsonPath = path.join(rootDir, 'DeviceMockups/framer/layouts.json');
const devicesJsonPath = path.join(rootDir, 'DeviceMockups/framer/devices.json');
const port = Number(process.argv[2] || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

async function exportPagePngs(pageUrl) {
  const require = createRequire(framerPkg);
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 3840, height: 3000 }, deviceScaleFactor: 1 });
    await page.goto(pageUrl, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      const tb = document.querySelector('.preview-toolbar');
      if (tb) tb.style.display = 'none';
      document.querySelectorAll('.poster-canvas').forEach((c) => {
        c.style.transform = 'none';
        c.style.marginBottom = '0px';
      });
    });

    const canvases = page.locator('.poster-canvas');
    const count = await canvases.count();
    const files = [];
    for (let i = 0; i < count; i++) {
      const el = canvases.nth(i);
      const nameAttr = await el.getAttribute('data-slide-name');
      const slug = (nameAttr || `slide-${i + 1}`)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const buf = await el.screenshot({ type: 'png' });
      files.push({
        filename: `${String(i + 1).padStart(2, '0')}-${slug}.png`,
        dataUrl: `data:image/png;base64,${buf.toString('base64')}`,
      });
    }
    return files;
  } finally {
    await browser.close();
  }
}

http
  .createServer(async (req, res) => {
    const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);

    if (req.method === 'GET' && reqPath === '/api/devices') {
      try {
        const appleDevices = fs.existsSync(devicesJsonPath)
          ? JSON.parse(fs.readFileSync(devicesJsonPath, 'utf8'))
          : [];
        const fallbackDevices = [
          {
            id: 'ipad-pro-m4-11-portrait',
            name: 'iPad Pro 11" (M4) Portrait',
            kind: 'tablet',
            screenW: 1668,
            screenH: 2420,
            frameNativeW: 940,
            frameNativeH: 1320,
            screenRect: { x: 53, y: 55, w: 834, h: 1210 },
          },
          {
            id: 'ipad-pro-m4-11-landscape',
            name: 'iPad Pro 11" (M4) Landscape',
            kind: 'tablet',
            screenW: 2420,
            screenH: 1668,
            frameNativeW: 1320,
            frameNativeH: 940,
            screenRect: { x: 55, y: 53, w: 1210, h: 834 },
          },
          {
            id: 'browser',
            name: 'Browser (16:9)',
            kind: 'browser',
            screenW: 1512,
            screenH: 949,
            frameNativeW: 1552,
            frameNativeH: 1053,
            screenRect: { x: 20, y: 84, w: 1512, h: 949 },
          },
          {
            id: 'app-icon',
            name: 'App Icon',
            kind: 'icon',
            screenW: 1024,
            screenH: 1024,
            frameNativeW: 1024,
            frameNativeH: 1024,
            screenRect: { x: 0, y: 0, w: 1024, h: 1024 },
          },
        ];
        const byId = new Map();
        for (const d of [...appleDevices, ...fallbackDevices]) {
          if (!byId.has(d.id)) byId.set(d.id, d);
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(Array.from(byId.values())));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'GET' && reqPath === '/api/layouts') {
      try {
        const raw = fs.existsSync(layoutsJsonPath) ? fs.readFileSync(layoutsJsonPath, 'utf8') : '[]';
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(raw);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST' && reqPath === '/api/layouts') {
      let body = '';
      req.on('data', (chunk) => (body += chunk));
      req.on('end', () => {
        try {
          const layout = JSON.parse(body || '{}');
          if (!layout.id || !Array.isArray(layout.frames)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: false, error: 'Missing layout id or frames' }));
            return;
          }
          // Lock layout & normalize each frame's bezel boolean
          layout.locked = true;
          layout.frames = layout.frames.map((f) => ({
            deviceId: f.deviceId,
            x: Math.round(Number(f.x) || 0),
            y: Math.round(Number(f.y) || 0),
            width: Math.round(Number(f.width) || 400),
            rotation: Number(f.rotation) || 0,
            showDeviceFrame: Boolean(f.showDeviceFrame),
          }));

          const existing = fs.existsSync(layoutsJsonPath)
            ? JSON.parse(fs.readFileSync(layoutsJsonPath, 'utf8'))
            : [];
          const idx = existing.findIndex((l) => l.id === layout.id);
          if (idx >= 0) existing[idx] = layout;
          else existing.push(layout);
          fs.writeFileSync(layoutsJsonPath, JSON.stringify(existing, null, 2));
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, layouts: existing }));
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }

    if (req.method === 'DELETE' && reqPath.startsWith('/api/layouts/')) {
      try {
        const targetId = decodeURIComponent(reqPath.slice('/api/layouts/'.length));
        const existing = fs.existsSync(layoutsJsonPath)
          ? JSON.parse(fs.readFileSync(layoutsJsonPath, 'utf8'))
          : [];
        const filtered = existing.filter((l) => l.id !== targetId);
        fs.writeFileSync(layoutsJsonPath, JSON.stringify(filtered, null, 2));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, layouts: filtered }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST' && reqPath === '/api/export-png') {
      let body = '';
      req.on('data', (chunk) => (body += chunk));
      req.on('end', async () => {
        try {
          const { pathname } = JSON.parse(body || '{}');
          const targetUrl = `http://127.0.0.1:${port}${pathname || '/template-social-portrait.html'}`;
          const files = await exportPagePngs(targetUrl);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, files }));
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }

    const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
    let filePath = reqPath.startsWith('/bezels/')
      ? path.join(rootDir, 'DeviceMockups/framer/dist', safePath)
      : path.join(rootDir, safePath === '/' ? 'Posters/template-social-portrait.html' : safePath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  })
  .listen(port, '127.0.0.1', () => {
    console.log(`Unified Marketing Studio server running at http://127.0.0.1:${port}/`);
    console.log(`  - Layout Editor:        http://127.0.0.1:${port}/DeviceMockups/layout-editor.html`);
    console.log(`  - Landing Page Example: http://127.0.0.1:${port}/Web/examples/studio-landing.html`);
    console.log(`  - Web Component Rules:  http://127.0.0.1:${port}/Web/examples/00-web-component-catalog.html`);
    console.log(`  - Architecture Study:   http://127.0.0.1:${port}/ArchitectureDiagrams/slide63-study.html`);
    console.log(`  - Portrait Template:    http://127.0.0.1:${port}/Posters/template-social-portrait.html`);
    console.log(`  - Square Template:      http://127.0.0.1:${port}/Posters/template-social-square.html`);
    console.log(`  - 4K Starter Template:  http://127.0.0.1:${port}/Posters/template-starter.html`);
  });
