import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();
const REPORT_PDF = path.join(ROOT, 'Biophysics_Group_Report_Final.pdf');
const OUT_DIR = path.join(ROOT, 'qa-screenshots', 'pdf-pages');
fs.mkdirSync(OUT_DIR, { recursive: true });

const PDFJS_DIR = path.join(ROOT, 'node_modules', 'pdfjs-dist', 'build');
const TARGET_PAGES = [3, 4, 5, 7, 8, 9];
const pdfBytes = fs.readFileSync(REPORT_PDF);

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/pdfjs/pdf.mjs') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
    res.end(fs.readFileSync(path.join(PDFJS_DIR, 'pdf.mjs')));
  } else if (urlPath === '/pdfjs/pdf.worker.mjs') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
    res.end(fs.readFileSync(path.join(PDFJS_DIR, 'pdf.worker.mjs')));
  } else if (urlPath === '/report.pdf') {
    res.writeHead(200, { 'Content-Type': 'application/pdf', 'Content-Length': String(pdfBytes.length) });
    res.end(pdfBytes);
  } else if (urlPath === '/favicon.ico') {
    res.writeHead(204);
    res.end();
  } else if (urlPath === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html><body style="margin:0;background:#fff;">
      <canvas id="c"></canvas>
      <script type="module">
        import * as pdfjsLib from '/pdfjs/pdf.mjs';
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.mjs';
        window.initPdf = async (b64) => {
          const bin = atob(b64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          window._pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
          return window._pdf.numPages;
        };
        window.renderPage = async (pageNum, scale) => {
          const page = await window._pdf.getPage(pageNum);
          const viewport = page.getViewport({ scale });
          const canvas = document.getElementById('c');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport }).promise;
          return { width: canvas.width, height: canvas.height };
        };
      </script>
    </body></html>`);
  } else {
    console.log('[404]', req.url);
    res.writeHead(404);
    res.end();
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

const browser = await chromium.launch({ executablePath: chromePath, headless: true });

try {
  const page = await browser.newPage();
  page.on('console', (m) => console.log('[browser]', m.type(), m.text()));
  page.on('pageerror', (e) => console.error('[pageerror]', e));
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
  const numPages = await page.evaluate((b64) => window.initPdf(b64), pdfBytes.toString('base64'));
  console.log('Loaded PDF pages:', numPages);
  for (const pageNum of TARGET_PAGES) {
    const dims = await page.evaluate(
      ({ p, s }) => window.renderPage(p, s),
      { p: pageNum, s: 4.0 }
    );
    const canvas = page.locator('#c');
    const outPath = path.join(OUT_DIR, `page_${String(pageNum).padStart(2, '0')}.png`);
    await canvas.screenshot({ path: outPath });
    console.log(`Rendered PDF page ${pageNum} (${dims.width}x${dims.height}) -> ${outPath}`);
  }
} finally {
  await browser.close();
  server.close();
}
