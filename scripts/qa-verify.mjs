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

// Cross-platform Chrome/Chromium binary discovery with Playwright fallback
const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => fs.existsSync(p));

const browser = await chromium.launch({
  ...(chromePath ? { executablePath: chromePath } : {}),
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader'],
});

const report = {
  errors: [],
  externalRequests: [],
  failedRequests: [],
  katexErrors: [],
  smallKatex: [],
  overflows: [],
  centeringFailures: [],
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

  // 1. Capture all 33 slides at 1920x1080 after entrance animations finish (~650ms)
  await page.goto(`${baseUrl}#/slide/01`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);

  for (let i = 1; i <= 33; i++) {
    const id = String(i).padStart(2, '0');
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(820);

    const check = await page.evaluate(() => {
      const stage = document.querySelector('.deck-stage-frame');
      const rect = stage?.getBoundingClientRect();
      const katexSizes = Array.from(document.querySelectorAll('.katex-wrap .katex')).map((el) =>
        parseFloat(getComputedStyle(el).fontSize)
      );
      return {
        katexErrors: document.querySelectorAll('.katex-error').length,
        smallKatex: katexSizes.filter((s) => s < 20),
        hOverflow: document.documentElement.scrollWidth > window.innerWidth,
        centeringOk: rect
          ? rect.left >= -1 && rect.right <= window.innerWidth + 1 && rect.top >= -1 && rect.bottom <= window.innerHeight + 1
          : false,
        rect: rect ? { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom } : null,
      };
    });
    if (check.katexErrors > 0) report.katexErrors.push({ slide: id, count: check.katexErrors });
    if (check.smallKatex.length > 0) report.smallKatex.push({ slide: id, sizes: check.smallKatex });
    if (check.hOverflow) report.overflows.push({ slide: id, viewport: '1920x1080' });
    if (!check.centeringOk) report.centeringFailures.push({ slide: id, viewport: '1920x1080', rect: check.rect });

    await page.screenshot({ path: path.join(SHOT_DIR, '1920', `slide_${id}.png`) });
  }

  // 2. Capture all 33 slides at 1280x720 + check centering at 1280x720 & 1440x900
  await page.setViewportSize({ width: 1280, height: 720 });
  for (let i = 1; i <= 33; i++) {
    const id = String(i).padStart(2, '0');
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const check1280 = await page.evaluate(() => {
      const rect = document.querySelector('.deck-stage-frame')?.getBoundingClientRect();
      return {
        hOverflow: document.documentElement.scrollWidth > window.innerWidth,
        centeringOk: rect
          ? rect.left >= -1 && rect.right <= window.innerWidth + 1 && rect.top >= -1 && rect.bottom <= window.innerHeight + 1
          : false,
        rect: rect ? { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom } : null,
      };
    });
    if (check1280.hOverflow) report.overflows.push({ slide: id, viewport: '1280x720' });
    if (!check1280.centeringOk) report.centeringFailures.push({ slide: id, viewport: '1280x720', rect: check1280.rect });
    await page.screenshot({ path: path.join(SHOT_DIR, '1280', `slide_${id}.png`) });
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  for (const id of ['01', '08', '21', '26', '32', '33']) {
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(450);
    const check1440 = await page.evaluate(() => {
      const rect = document.querySelector('.deck-stage-frame')?.getBoundingClientRect();
      return {
        centeringOk: rect
          ? rect.left >= -1 && rect.right <= window.innerWidth + 1 && rect.top >= -1 && rect.bottom <= window.innerHeight + 1
          : false,
        rect: rect ? { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom } : null,
      };
    });
    if (!check1440.centeringOk) report.centeringFailures.push({ slide: id, viewport: '1440x900', rect: check1440.rect });
  }

  // 3. Interactive state checks (no cue-blocking!)
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Slide 01 live particle switcher
  await page.goto(`${baseUrl}#/slide/01`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(550);
  await page.getByRole('button', { name: /پروتون \(H\)/ }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(SHOT_DIR, 'cues', 'slide_01_proton.png') });
  await page.getByRole('button', { name: /گاما \(γ\)/ }).click();
  await page.waitForTimeout(200);
  await page.getByRole('button', { name: /آهن \(Fe\)/ }).click();

  // Slide 09 ROI preset
  await page.goto(`${baseUrl}#/slide/09`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(550);
  await page.getByRole('button', { name: /آهن \(Fe\) · ۳۰ دقیقه/ }).click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SHOT_DIR, 'cues', 'slide_09_roi_fe30.png') });

  // Slide 17 mode switcher
  await page.goto(`${baseUrl}#/slide/17`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(550);
  await page.getByRole('button', { name: /فقط سلول‌های مثبت/ }).click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SHOT_DIR, 'cues', 'slide_17_pos_only.png') });

  // Slide 30 tabs (synthetic N0=100 & Oizumi H/He/C)
  await page.goto(`${baseUrl}#/slide/30`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(550);
  await page.getByRole('button', { name: /۲\. سناریوی/ }).click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(SHOT_DIR, 'cues', 'slide_30_tab1.png') });
  await page.getByRole('button', { name: /۳\. تشخیص/ }).click();
  await page.waitForTimeout(820);
  await page.screenshot({ path: path.join(SHOT_DIR, 'cues', 'slide_30_tab2.png') });

  // 4. Disabled WebGL fallback test (?nowebgl=1 on slides 03, 05, 07)
  const fallbackStatus = {};
  for (const id of ['03', '05', '07']) {
    await page.goto(`${baseUrl}?nowebgl=1#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.slide-title', { timeout: 5000 });
    await page.waitForSelector('[data-testid="three-fallback"]', { timeout: 5000 });
    await page.waitForTimeout(450);
    fallbackStatus[id] = await page.locator('[data-testid="three-fallback"]').isVisible();
    await page.screenshot({ path: path.join(SHOT_DIR, 'modes', `nowebgl_${id}.png`) });
  }
  report.rehearsal.webglFallbacks = fallbackStatus;

  // 5. Light theme & Mobile 390x844 samples
  await page.goto(`${baseUrl}#/slide/01`, { waitUntil: 'networkidle' });
  await page.keyboard.press('g');
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SHOT_DIR, 'modes', 'overview_modal.png') });
  await page.getByRole('button', { name: /حالت روشن پروژکتور/ }).click();
  await page.keyboard.press('Escape');
  for (const id of ['01', '03', '05', '07', '08', '09', '14', '17', '21', '25', '26', '27', '30', '32', '33']) {
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(SHOT_DIR, 'modes', `light_${id}.png`) });
  }
  // Restore dark theme
  await page.keyboard.press('g');
  await page.getByRole('button', { name: /حالت تیره زغالی/ }).click();
  await page.keyboard.press('Escape');

  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of ['01', '09', '17', '25', '32', '33']) {
    await page.goto(`${baseUrl}#/slide/${id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (mobileOverflow) report.overflows.push({ slide: id, viewport: '390x844' });
    await page.screenshot({ path: path.join(SHOT_DIR, 'modes', `mobile_${id}.png`), fullPage: true });
  }

  // 6. Live keyboard & deep-link & reset rehearsal + Slide 01 chapter click
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(`${baseUrl}#/slide/01`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: /مدل و آزمون فرضیه/ }).click();
  await page.waitForTimeout(250);
  report.rehearsal.coverNavToSinaHash = await page.evaluate(() => window.location.hash);

  await page.goto(`${baseUrl}#/slide/25`, { waitUntil: 'networkidle' });
  await page.reload({ waitUntil: 'networkidle' });
  report.rehearsal.deepLink25ReloadHash = await page.evaluate(() => window.location.hash);

  await page.keyboard.press('s');
  await page.waitForTimeout(200);
  report.rehearsal.drawerOpened = await page.locator('aside[role="dialog"]').isVisible();
  await page.screenshot({ path: path.join(SHOT_DIR, 'modes', 'source_drawer_25.png') });
  await page.keyboard.press('Escape');
  report.rehearsal.drawerClosedOnEsc = !(await page.locator('aside[role="dialog"]').isVisible());

  await page.goto(`${baseUrl}#/slide/01`, { waitUntil: 'networkidle' });
  for (let i = 1; i < 33; i++) {
    await page.keyboard.press('ArrowLeft');
  }
  report.rehearsal.endHashAfterForward = await page.evaluate(() => window.location.hash);
  for (let i = 33; i > 1; i--) {
    await page.keyboard.press('ArrowRight');
  }
  report.rehearsal.startHashAfterBackward = await page.evaluate(() => window.location.hash);

  fs.writeFileSync(path.join(SHOT_DIR, 'qa-report.json'), JSON.stringify(report, null, 2), 'utf8');
  console.log('QA Verification complete:', JSON.stringify(report, null, 2));
} finally {
  await browser.close();
  server.close();
}
