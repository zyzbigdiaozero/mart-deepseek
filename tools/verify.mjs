import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const errors = [];
let failed = 0;
const expect = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) { failed++; process.exitCode = 1; } };

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', '--force-color-profile=srgb'],
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.on('pageerror', (e) => errors.push(e.stack || e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto('http://127.0.0.1:5188/?t=1.0', { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction('window.__READY__ === true', { timeout: 180000 });
await new Promise((r) => setTimeout(r, 500));

const read = () => page.evaluate(() => {
  const d = window.__diorama;
  const c = d.camera.position, t = d.controls.target;
  return {
    cam: c.toArray(), target: t.toArray(), dist: c.distanceTo(t),
    doorLeftX: d.storeRefs.door.left.position.x,
    doorLeftClosedX: d.storeRefs.door.leftClosedX,
    doorSpill: d.storeRefs.door.spillMat.opacity,
    signal: d.wet.signalStreak.mat.color.getHexString(),
    rainTime: d.weather.rainMat.uniforms.uTime.value,
    ripplesActive: d.weather.ripples.states.filter((s) => s.active).length,
    dripsFalling: d.weather.drips.filter((d2) => d2.falling).length,
    visibleText: document.body.innerText.trim(),
    domInteractive: [...document.querySelectorAll('button,a,input,select,textarea,label')].length,
    openColor: d.storeRefs.flickerMats.open ? d.storeRefs.flickerMats.open.color.r : null,
    calls: d.renderer.info.render.calls,
    triangles: d.renderer.info.render.triangles,
    time: d.weather.rainMat.uniforms.uTime.value,
  };
});

const s0 = await read();
console.log('initial', JSON.stringify({ cam: s0.cam.map((v) => +v.toFixed(2)), dist: +s0.dist.toFixed(2), door: s0.doorLeftX, rainTime: +s0.time.toFixed(2), ripples: s0.ripplesActive, drips: s0.dripsFalling }));
expect(s0.visibleText === '', 'no text / HUD in the DOM');
expect(s0.domInteractive === 0, 'no interactive UI widgets');
expect(Math.abs(s0.doorLeftX - s0.doorLeftClosedX) < 0.01, 'door is closed at t=1.0');
expect(s0.doorSpill < 0.08, 'door light spill is low when closed');
expect(s0.ripplesActive > 3, 'ripples active (' + s0.ripplesActive + ')');
expect(s0.dripsFalling > 3, 'eave drips falling (' + s0.dripsFalling + ')');

// let the live clock run briefly
await new Promise((r) => setTimeout(r, 900));
const s1 = await read();
console.log('clock advanced', s0.rainTime.toFixed(3), '->', s1.rainTime.toFixed(3));
expect(s1.rainTime > s0.rainTime + 0.005, 'rain shader clock advances');

// pause and sample deterministic times
await page.evaluate(() => window.__diorama.setPaused(true));
await page.evaluate(() => window.__diorama.setTime(5.6));
await page.waitForFunction(() => {
  const d = window.__diorama;
  return d.storeRefs.door.left.position.x < d.storeRefs.door.leftClosedX - 0.4;
}, { timeout: 60000, polling: 80 });
const sOpen = await read();
console.log('door offset', (sOpen.doorLeftX - sOpen.doorLeftClosedX).toFixed(2), 'spill', sOpen.doorSpill.toFixed(2));
expect(sOpen.doorLeftX < sOpen.doorLeftClosedX - 0.4, 'door slides open at t=5.6');
expect(sOpen.doorSpill > 0.3, 'warm spill light fades in with open door');

const sigs = {};
for (const [label, t, expectHex] of [['green', 2.0, '30f0a8'], ['yellow', 8.0, 'ffc34a'], ['red', 11.5, 'ff5a62']]) {
  await page.evaluate((tt) => window.__diorama.setTime(tt), t);
  await page.waitForFunction((hex) => window.__diorama.wet.signalStreak.mat.color.getHexString() === hex, { timeout: 60000, polling: 80 }, expectHex);
  sigs[label] = (await read()).signal;
}
console.log('signal streak colours', JSON.stringify(sigs));
expect(sigs.green !== sigs.yellow && sigs.yellow !== sigs.red && sigs.green !== sigs.red, 'traffic signal colour changes across its cycle');

// flicker samples while live
await page.evaluate(() => { window.__diorama.setTime(2.0); window.__diorama.setPaused(false); });
const vals = [];
for (let i = 0; i < 7; i++) {
  await new Promise((r) => setTimeout(r, 180));
  vals.push((await read()).openColor);
}
console.log('open sign colour samples', vals.map((v) => v.toFixed(3)).join(' '));
expect(new Set(vals.map((v) => v.toFixed(3))).size > 1, 'neon sign flickers subtly');

// orbit drag
const before = await read();
await page.mouse.move(720, 450);
await page.mouse.down();
await page.mouse.move(940, 500, { steps: 12 });
await page.mouse.up();
await new Promise((r) => setTimeout(r, 700));
const afterDrag = await read();
const dragDist = Math.hypot(...afterDrag.cam.map((v, i) => v - before.cam[i]));
console.log('drag moved camera by', dragDist.toFixed(2));
expect(dragDist > 1.0, 'drag rotates the camera');
expect(Math.hypot(...afterDrag.target.map((v, i) => v - before.target[i])) < 0.05, 'orbit stays centred on the diorama');

// wheel zoom
const dBefore = afterDrag.dist;
await page.mouse.move(720, 450);
await page.mouse.wheel({ deltaY: -600 });
await new Promise((r) => setTimeout(r, 700));
const afterZoom = await read();
console.log('zoom distance', dBefore.toFixed(2), '->', afterZoom.dist.toFixed(2));
expect(afterZoom.dist < dBefore - 0.5, 'wheel zooms the camera');

console.log('draw calls', afterZoom.calls, 'triangles', afterZoom.triangles);

// offline single-file check
const page2 = await browser.newPage();
page2.on('pageerror', (e) => errors.push('offline: ' + (e.stack || e.message)));
await page2.goto(pathToFileURL(path.join(root, 'dist/index.html')).href, { waitUntil: 'load', timeout: 90000 });
await page2.waitForFunction('window.__READY__ === true', { timeout: 180000 });
const off = await page2.evaluate(() => ({ calls: window.__diorama.renderer.info.render.calls, text: document.body.innerText.trim() }));
console.log('offline file:// ready, draw calls', off.calls);
expect(off.calls > 100, 'standalone dist/index.html runs offline');

expect(errors.length === 0, 'no runtime/console errors ' + JSON.stringify(errors));
await browser.close();
console.log(failed === 0 ? 'ALL CHECKS PASSED' : `${failed} CHECK(S) FAILED`);
