// 빌드된 CV 페이지(dist/cv/index.html)를 A4 PDF(dist/cv.pdf)로 저장합니다.
// 사용: npm run build && npm run pdf   (또는 npm run build:all)
// 브라우저: Playwright Chromium → 없으면 이 컴퓨터의 Edge/Chrome 사용
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { chromium } from 'playwright';

const dist = resolve('dist');
const out = join(dist, 'cv.pdf');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.xml': 'application/xml',
};

// dist 폴더를 잠깐 띄우는 정적 서버
const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = join(dist, path);
    if (!file.startsWith(dist)) throw new Error('forbidden');
    const s = await stat(file);
    const body = await readFile(s.isDirectory() ? join(file, 'index.html') : file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

async function launch() {
  const channels = [undefined, 'msedge', 'chrome'];
  let lastError;
  for (const channel of channels) {
    try {
      return await chromium.launch(channel ? { channel } : {});
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError;
}

const browser = await launch();
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.goto(`http://127.0.0.1:${port}/cv/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: out,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate:
      '<div style="width:100%;font-size:8px;color:#64748b;text-align:center;font-family:Arial,sans-serif;">' +
      '<span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  });
  const { size } = await stat(out);
  console.log(`CV PDF 생성: ${out} (${Math.round(size / 1024)} KB)`);
} finally {
  await browser.close();
  server.close();
}
