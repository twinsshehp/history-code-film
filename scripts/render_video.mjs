#!/usr/bin/env node
// Standalone deterministic multi-worker headless Chromium renderer (fallback when LEMO_OPUSCAR_DIR is unset)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const dir = path.resolve(args[0] || '.');
const [W, H] = opt('--size', '1920x1080').split('x').map(Number);
const FPS = Number(opt('--fps', 30));
const WK = Math.max(1, Number(opt('--workers', 4)));
const out = path.resolve(opt('--out', path.join(dir, 'out', 'video_silent.mp4')));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

const { chromium } = await import('playwright');
const srv = http.createServer((req, res) => {
  const clean = decodeURIComponent((req.url || '/').split('?')[0]);
  const fp = path.join(dir, clean === '/' ? 'index.html' : clean);
  if (!fp.startsWith(dir) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const { port } = srv.address();
const url = `http://127.0.0.1:${port}/index.html`;

const outDir = path.dirname(out);
fs.mkdirSync(outDir, { recursive: true });
const segDir = fs.mkdtempSync(path.join(outDir, '.segs-'));

const probeB = await chromium.launch();
const probeP = await probeB.newPage({ viewport: { width: W, height: H } });
await probeP.goto(url);
await probeP.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
const DUR = await probeP.evaluate(() => window.DUR);
await probeB.close();

const TOTAL = Math.round(DUR * FPS);
const per = Math.ceil(TOTAL / WK);
const t0 = Date.now();

await Promise.all([...Array(WK)].map(async (_, w) => {
  const a = w * per;
  const b = Math.min(TOTAL, a + per);
  if (a >= b) return;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto(url);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p',
    `seg_${w}.mp4`,
  ], { cwd: segDir, stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = new Promise((r) => ff.on('close', r));
  for (let f = a; f < b; f++) {
    await page.evaluate((t) => window.render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  const code = await closed;
  await browser.close();
  if (code !== 0) throw new Error(`ffmpeg worker ${w} exited with ${code}`);
}));

const listPath = path.join(segDir, 'segs.txt');
fs.writeFileSync(
  listPath,
  [...Array(WK)].map((_, w) => `file 'seg_${w}.mp4'`).filter((_, w) => w * per < TOTAL).join('\n'),
);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'segs.txt', '-c', 'copy', 'merged.mp4'], { cwd: segDir });
fs.renameSync(path.join(segDir, 'merged.mp4'), out);
fs.rmSync(segDir, { recursive: true, force: true });
srv.close();
console.log(`done ${out} ${TOTAL} frames ${((Date.now() - t0) / 1000).toFixed(0)}s`);
