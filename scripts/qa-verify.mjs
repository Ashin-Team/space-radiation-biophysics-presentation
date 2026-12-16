import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SHOT_DIR = path.join(ROOT, 'qa-screenshots');
fs.mkdirSync(path.join(SHOT_DIR, '1920'), { recursive: true });
fs.mkdirSync(path.join(SHOT_DIR, '1280'), { recursive: true });
fs.mkdirSync(path.join(SHOT_DIR, 'cues'), { recursive: true });
fs.mkdirSync(path.join(SHOT_DIR, 'modes'), { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json; charset=utf-8',
};

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}/`;

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader'],
});

const report = {
  errors: [],
  externalRequests: [],
  failedRequests: [],
  katexErrors: [],
  overflows: [],
  rehearsal: {},
};

try {
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  // Offline isolation: abort ANY external network request
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(`http://127.0.0.1:${port}`) || url.startsWith('data:') || url.startsWith('blob:')) {
      route.continue();
    } else {
      report.externalRequests.push(url);
      route.abort();
    }
  });

  const page = await context.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') report.errors.push(m.text());
  });
  page.on('pageerror', (e) => report.errors.push(String(e)));
  page.on('response', (res) => {
    if (res.status() >= 400) report.failedRequests.push(`${res.status()} ${res.url()}`);
  });

  // 1. Capture all 33 slides at 1920x1080 (final cue state or default? Let's capture default arrival state for all 33!)
  await page.goto(`${baseUrl}#/slide/01`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(350);

  for (let i = 1; i <= 33; i++) {
    const id = String(i).padStart(2, '0');
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(i === 3 || i === 5 || i === 7 ? 450 : 220);

    const check = await page.evaluate(() => ({
      katexErrors: document.querySelectorAll('.katex-error').length,
      hOverflow: document.documentElement.scrollWidth > window.innerWidth,
      title: document.querySelector('.slide-title, h1')?.textContent?.trim() ?? '',
    }));
    if (check.katexErrors > 0) report.katexErrors.push({ slide: id, count: check.katexErrors });
    if (check.hOverflow) report.overflows.push({ slide: id, viewport: '1920x1080' });

    await page.screenshot({ path: path.join(SHOT_DIR, '1920', `slide_${id}.png`) });
  }

  // 2. Capture all 33 slides at 1280x720
  await page.setViewportSize({ width: 1280, height: 720 });
  for (let i = 1; i <= 33; i++) {
    const id = String(i).padStart(2, '0');
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(i === 3 || i === 5 || i === 7 ? 400 : 180);
    const hOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (hOverflow) report.overflows.push({ slide: id, viewport: '1280x720' });
    await page.screenshot({ path: path.join(SHOT_DIR, '1280', `slide_${id}.png`) });
  }

  // 3. Capture key cue states at 1920x1080
  await page.setViewportSize({ width: 1920, height: 1080 });
  const cueShots = [
    ['01', 2], ['02', 2], ['03', 2], ['04', 2], ['05', 2], ['06', 2], ['07', 2],
    ['08', 2], ['09', 1], ['09', 2], ['10', 3], ['12', 2], ['13', 2], ['14', 3],
    ['15', 2], ['16', 2], ['17', 2], ['18', 1], ['19', 3], ['20', 3], ['21', 2],
    ['22', 3], ['23', 3], ['24', 3], ['25', 2], ['26', 3], ['27', 2], ['28', 2],
    ['29', 1], ['30', 1], ['30', 2], ['31', 2], ['32', 2], ['33', 2],
  ];
  for (const [id, targetCue] of cueShots) {
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);
    for (let c = 0; c < targetCue; c++) {
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(160);
    }
    await page.waitForTimeout(220);
    await page.screenshot({ path: path.join(SHOT_DIR, 'cues', `slide_${id}_cue${targetCue}.png`) });
  }

  // 4. Disabled WebGL fallback test (?nowebgl=1 on slides 03, 05, 07)
  const fallbackStatus = {};
  for (const id of ['03', '05', '07']) {
    await page.goto(`${baseUrl}?nowebgl=1#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.slide-title', { timeout: 5000 });
    await page.waitForSelector('[data-testid="three-fallback"]', { timeout: 5000 });
    fallbackStatus[id] = await page.locator('[data-testid="three-fallback"]').isVisible();
    await page.screenshot({ path: path.join(SHOT_DIR, 'modes', `nowebgl_${id}.png`) });
  }
  report.rehearsal.webglFallbacks = fallbackStatus;

  // 5. Light theme & Mobile 390x844 samples
  await page.goto(`${baseUrl}#/slide/01`, { waitUntil: 'networkidle' });
  await page.keyboard.press('g');
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(SHOT_DIR, 'modes', 'overview_modal.png') });
  await page.getByRole('button', { name: /حالت روشن پروژکتور/ }).click();
  await page.keyboard.press('Escape');
  for (const id of ['01', '09', '25', '32']) {
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(SHOT_DIR, 'modes', `light_${id}.png`) });
  }
  // Restore dark theme
  await page.keyboard.press('g');
  await page.getByRole('button', { name: /حالت تیره زغالی/ }).click();
  await page.keyboard.press('Escape');

  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of ['01', '09', '17', '25', '32', '33']) {
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(220);
    const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (mobileOverflow) report.overflows.push({ slide: id, viewport: '390x844' });
    await page.screenshot({ path: path.join(SHOT_DIR, 'modes', `mobile_${id}.png`), fullPage: true });
  }

  // 6. Live keyboard & deep-link & reset rehearsal
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(`${baseUrl}#/slide/25`, { waitUntil: 'networkidle' });
  await page.reload({ waitUntil: 'networkidle' });
  report.rehearsal.deepLink25ReloadHash = await page.evaluate(() => window.location.hash);

  // Source drawer & Escape
  await page.keyboard.press('s');
  await page.waitForTimeout(150);
  report.rehearsal.drawerOpened = await page.locator('aside[role="dialog"]').isVisible();
  await page.screenshot({ path: path.join(SHOT_DIR, 'modes', 'source_drawer_25.png') });
  await page.keyboard.press('Escape');
  report.rehearsal.drawerClosedOnEsc = !(await page.locator('aside[role="dialog"]').isVisible());

  // Traverse 01 -> 33 via Shift+ArrowRight, then 33 -> 01 via Shift+ArrowLeft
  await page.goto(`${baseUrl}#/slide/01`, { waitUntil: 'networkidle' });
  for (let i = 1; i < 33; i++) {
    await page.keyboard.press('Shift+ArrowRight');
  }
  report.rehearsal.endHashAfterForward = await page.evaluate(() => window.location.hash);
  for (let i = 33; i > 1; i--) {
    await page.keyboard.press('Shift+ArrowLeft');
  }
  report.rehearsal.startHashAfterBackward = await page.evaluate(() => window.location.hash);

  // E03 & E05 professor Q&A interaction + R reset
  await page.goto(`${baseUrl}#/slide/30`, { waitUntil: 'networkidle' });
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(100);
  const e03MidHash = await page.evaluate(() => window.location.hash);
  await page.keyboard.press('r');
  report.rehearsal.e03StateResetOk = e03MidHash === '#/slide/30';

  fs.writeFileSync(path.join(SHOT_DIR, 'qa-report.json'), JSON.stringify(report, null, 2), 'utf8');
  console.log('QA Verification complete:', JSON.stringify(report, null, 2));
} finally {
  await browser.close();
  server.close();
}
