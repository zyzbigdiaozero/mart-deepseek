import puppeteer from 'puppeteer-core';
import fs from 'node:fs/promises';
import path from 'node:path';

const url = process.argv[2] || 'http://127.0.0.1:5188/?t=5.5';
const out = process.argv[3] || 'shots/initial.png';
const vw = Number(process.argv[4] || 1600);
const vh = Number(process.argv[5] || 1000);
const waitMs = Number(process.argv[6] || 1500);
const view = process.argv[7] || '';

await fs.mkdir(path.dirname(out), { recursive: true });
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: [
    '--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist',
    '--hide-scrollbars', '--force-color-profile=srgb', `--window-size=${vw},${vh}`,
  ],
  defaultViewport: { width: vw, height: vh, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.on('console', (msg) => console.log('[console]', msg.type(), msg.text()));
page.on('pageerror', (err) => console.log('[pageerror]', err.stack || err.message));
page.on('requestfailed', (req) => console.log('[requestfailed]', req.url(), req.failure()?.errorText));
const started = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction('window.__READY__ === true', { timeout: 180000 });
console.log('ready in', Date.now() - started, 'ms');

if (view) {
  // Optional named viewpoints for QA: a=near-store, b=alley, c=top, d=back
  const views = {
    a: { pos: [9.0, 5.4, 10.5], tgt: [-0.4, 1.45, -1.2] },
    b: { pos: [-10.5, 6.6, 11.0], tgt: [-4.2, 1.3, -0.4] },
    c: { pos: [2.0, 23.0, 12.0], tgt: [-0.4, 0.8, 0.0] },
    d: { pos: [-11.5, 8.5, -15.0], tgt: [-1.2, 1.2, -1.5] },
    e: { pos: [16.5, 7.0, -11.0], tgt: [-0.5, 1.2, -1.4] },
    f: { pos: [0.2, 3.6, 9.6], tgt: [-0.4, 1.45, -3.0] },
    g: { pos: [1.0, 7.0, 6.8], tgt: [-1.4, 0.95, -2.7] },
    h: { pos: [-1.7, 4.8, 5.2], tgt: [-1.6, 1.15, -2.3] },
    i: { pos: [10.4, 6.8, 12.4], tgt: [-0.8, 1.25, -1.15] },
  };
  const v = views[view];
  if (v) {
    await page.evaluate((vv) => {
      const d = window.__diorama;
      d.camera.position.set(...vv.pos);
      d.controls.target.set(...vv.tgt);
      d.controls.update();
    }, v);
    await new Promise((r) => setTimeout(r, 500));
  }
}
await new Promise((r) => setTimeout(r, waitMs));
const info = await page.evaluate(() => {
  const d = window.__diorama;
  const r = d.renderer.info.render;
  const gl = d.renderer.getContext();
  return {
    calls: r.calls, triangles: r.triangles, points: r.points, lines: r.lines,
    textures: d.renderer.info.memory.textures, geometries: d.renderer.info.memory.geometries,
    glRenderer: gl.getParameter(gl.RENDERER), glVersion: gl.getParameter(gl.VERSION),
    size: [window.innerWidth, window.innerHeight],
    stats: d.stats,
  };
});
console.log(JSON.stringify(info));
await page.screenshot({ path: out });
await browser.close();
console.log('saved', out);
