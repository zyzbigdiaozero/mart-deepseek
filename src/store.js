import * as THREE from 'three';
import {
  toon, basic, mesh, box, plane, cyl, sphere, torus, tubeBetween,
  addEdges, canvasTexture, text, rr, glassRainMaterial, addGlow, glowTexture,
  atlasPlaneGeometry, U_TIME,
} from './materials.js';
import { STORE as ST, DOOR } from './layout.js';
import { buildACUnit } from './props.js';
import {
  storeSignFront, storeSignSide, categoryTexture, openSignTexture,
  posterTexture, magazineAtlas, interiorFloorTexture, coolerHeaderTexture,
  bentoStripTexture, clockTexture, staffOnlyTexture, autoDoorSticker,
  floorGuideTexture,
} from './textures.js';

const F = ST.floor;
const CEIL = ST.ceil;
const mod = (n, m) => ((n % m) + m) % m;

function labelTex(txt, bg, fg, w = 256, h = 96, size = 46) {
  return canvasTexture(w, h, (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(5, 5, W - 10, H - 10);
    text(g, txt, W / 2, H / 2 + 2, { size, weight: 800, color: fg, align: 'center', spacing: 2 });
  });
}

function priceStripTexture() {
  return canvasTexture(1024, 40, (g, W, H) => {
    g.fillStyle = '#fff5e0'; g.fillRect(0, 0, W, H);
    const cols = ['#ef8a4b', '#4fa6b8', '#efc34e', '#e86b6d'];
    for (let i = 0; i < 16; i++) {
      const x = i * 64;
      g.fillStyle = cols[i % 4];
      rr(g, x + 6, 7, 52, 26, 6); g.fill();
      g.fillStyle = 'rgba(255,255,255,.9)';
      for (let k = 0; k < 5; k++) g.fillRect(x + 12 + k * 8, 15, 4, 4);
    }
  });
}

function makePoster(tex, w, h, x, y, z, ry = 0) {
  const m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  const p = plane(w, h, m, { x, y, z, ry });
  p.renderOrder = 3;
  return p;
}

export function buildStore(scene, stock) {
  const store = new THREE.Group();
  store.name = 'store';
  scene.add(store);

  const refs = {
    door: {}, flickerMats: {}, steam: [], signPulse: [],
  };

  /* ------------------------------------------------------------------ */
  /* Materials                                                           */
  /* ------------------------------------------------------------------ */
  const extMat = toon(0xe3dccb);
  const creamMat = toon(0xefdfc2, { emissive: 0x4a331c, emissiveIntensity: 0.12 });
  const tealMat = toon(0x1f656d);
  const tealLight = toon(0x2f858c);
  const orangeMat = toon(0xef8a4c);
  const frameMat = toon(0x1c4550);
  const darkFrame = toon(0x223843);
  const kickMat = toon(0xd0d9df);
  const roofMat = toon(0x45566e);
  const roofEdge = toon(0x5a6c86);
  const intFloorMat = toon(0xffffff, { map: interiorFloorTexture() });
  intFloorMat.map.wrapS = intFloorMat.map.wrapT = THREE.RepeatWrapping;
  intFloorMat.map.repeat.set(3.2, 3.8);
  const intWallMat = toon(0xeed8b2, { emissive: 0x6a4e2c, emissiveIntensity: 0.2 });
  const shelfMat = toon(0xd0b98f, { emissive: 0x5a4326, emissiveIntensity: 0.15 });
  const shelfTeal = toon(0x235f68, { emissive: 0x122f33, emissiveIntensity: 0.2 });
  const steelMat = toon(0xb4c2cd, { emissive: 0x3c4852, emissiveIntensity: 0.16 });
  const darkGlass = basic(0x1b2b3a, { transparent: true, opacity: 0.86 });
  const priceTex = priceStripTexture();
  const priceMat = new THREE.MeshBasicMaterial({ map: priceTex, toneMapped: false });

  /* ------------------------------------------------------------------ */
  /* Exterior shell                                                      */
  /* ------------------------------------------------------------------ */
  const H_OUT = ST.roof - 0.14;
  const cx = (ST.x0 + ST.x1) / 2;
  const cz = (ST.z0 + ST.z1) / 2;

  // back + left walls
  store.add(box(ST.x1 - ST.x0, H_OUT, 0.14, extMat, { x: cx, y: 0.14 + H_OUT / 2, z: ST.z0 + 0.07 }));
  store.add(box(0.14, H_OUT, ST.z1 - ST.z0, extMat, { x: ST.x0 + 0.07, y: 0.14 + H_OUT / 2, z: cz }));
  // left wall lower wainscot (alley side)
  store.add(box(0.035, 0.95, ST.z1 - ST.z0 - 0.1, toon(0x687a8d), { x: ST.x0 - 0.012, y: 0.14 + 0.475, z: cz, edge: false }));

  // right wall : solid rear section, header, kick wall
  store.add(box(0.14, H_OUT, 1.85, extMat, { x: ST.x1 - 0.07, y: 0.14 + H_OUT / 2, z: -5.475 }));
  const rwLen = ST.z1 - (-4.52);
  const rwCz = (ST.z1 - 4.52) / 2;
  store.add(box(0.14, ST.roof - ST.glassY1, rwLen, extMat, { x: ST.x1 - 0.07, y: (ST.roof + ST.glassY1) / 2, z: rwCz }));
  store.add(box(0.14, ST.glassY0 - 0.14, rwLen, kickMat, { x: ST.x1 - 0.07, y: (ST.glassY0 + 0.14) / 2, z: rwCz }));
  store.add(box(0.035, 0.09, rwLen, tealMat, { x: ST.x1 + 0.008, y: 0.19, z: rwCz, edge: false }));
  store.add(box(0.04, 0.05, rwLen, tealMat, { x: ST.x1 + 0.012, y: ST.glassY0 - 0.02, z: rwCz, edge: false }));

  // front kick wall (left of the door)
  const fkW = DOOR.x0 - ST.x0;
  store.add(box(fkW, ST.glassY0 - 0.14, 0.14, kickMat, { x: (DOOR.x0 + ST.x0) / 2, y: (ST.glassY0 + 0.14) / 2, z: ST.z1 - 0.07 }));
  store.add(box(fkW, 0.09, 0.035, tealMat, { x: (DOOR.x0 + ST.x0) / 2, y: 0.19, z: ST.z1 + 0.008, edge: false }));
  store.add(box(fkW, 0.05, 0.04, tealMat, { x: (DOOR.x0 + ST.x0) / 2, y: ST.glassY0 - 0.02, z: ST.z1 + 0.012, edge: false }));
  // front column right of door
  store.add(box(ST.x1 - DOOR.x1, ST.glassY1 - 0.14, 0.14, extMat, { x: (ST.x1 + DOOR.x1) / 2, y: (ST.glassY1 + 0.14) / 2, z: ST.z1 - 0.07 }));
  // header walls
  store.add(box(ST.x1 - ST.x0, ST.roof - ST.glassY1, 0.14, extMat, { x: cx, y: (ST.roof + ST.glassY1) / 2, z: ST.z1 - 0.07 }));
  // corner pilasters
  store.add(box(0.13, H_OUT, 0.16, extMat, { x: ST.x0 + 0.065, y: 0.14 + H_OUT / 2, z: ST.z1 - 0.06 }));
  store.add(box(0.12, ST.glassY1 - 0.14, 0.16, extMat, { x: ST.x1 - 0.06, y: (ST.glassY1 + 0.14) / 2, z: ST.z1 - 0.06 }));
  // corner trims (teal)
  store.add(box(0.16, 0.22, 0.17, tealMat, { x: ST.x0 + 0.08, y: 0.25, z: ST.z1 - 0.055, edge: false }));
  store.add(box(0.14, 0.22, 0.17, tealMat, { x: ST.x1 - 0.07, y: 0.25, z: ST.z1 - 0.055, edge: false }));
  // back wall door (service exit)
  store.add(box(0.82, 1.95, 0.05, toon(0x7f98a6), { x: -1.15, y: 0.14 + 0.975, z: ST.z0 - 0.02 }));
  store.add(box(0.34, 0.35, 0.02, darkGlass, { x: -1.15, y: 1.62, z: ST.z0 - 0.05, edge: false }));
  store.add(box(0.05, 0.2, 0.04, steelMat, { x: -0.84, y: 1.08, z: ST.z0 - 0.055 }));
  // exterior cladding on the alley / rear sides (keeps the night skin distinct from the warm interior)
  const extBack = toon(0xcac2b1);
  store.add(box(0.016, H_OUT, ST.z1 - ST.z0, extBack, { x: ST.x0 - 0.008, y: 0.14 + H_OUT / 2, z: cz }));
  store.add(box(0.016, H_OUT, 1.85, extBack, { x: ST.x1 + 0.008, y: 0.14 + H_OUT / 2, z: -5.475 }));
  store.add(box(ST.x1 - ST.x0, H_OUT, 0.016, extBack, { x: cx, y: 0.14 + H_OUT / 2, z: ST.z0 - 0.008 }));
  // teal belt along exterior walls
  store.add(box(0.022, 0.12, ST.z1 - ST.z0 - 0.04, tealMat, { x: ST.x0 - 0.026, y: 1.22, z: cz, edge: false }));
  store.add(box(0.022, 0.12, 1.85, tealMat, { x: ST.x1 + 0.026, y: 1.22, z: -5.475, edge: false }));
  // alley wall: framed poster, vent, meter cabinet
  store.add(box(0.024, 0.72, 0.52, frameMat, { x: ST.x0 - 0.032, y: 2.0, z: -1.7 }));
  const alleyPoster = plane(0.44, 0.62, new THREE.MeshBasicMaterial({ map: posterTexture('rainy'), toneMapped: false }), { x: ST.x0 - 0.046, y: 2.0, z: -1.7, ry: -Math.PI / 2 });
  alleyPoster.renderOrder = 3; store.add(alleyPoster);
  for (let i = 0; i < 5; i++) {
    store.add(box(0.024, 0.02, 0.44, darkFrame, { x: ST.x0 - 0.032, y: 2.74 - i * 0.06, z: -3.35, edge: false, cast: false }));
  }
  store.add(box(0.07, 0.5, 0.36, toon(0xa2afb6), { x: ST.x0 - 0.06, y: 1.62, z: -4.75 }));
  // right rear wall: framed poster, vent, downpipe and ground AC unit
  store.add(box(0.024, 0.72, 0.52, frameMat, { x: ST.x1 + 0.032, y: 1.98, z: -4.95 }));
  const sidePoster = plane(0.44, 0.62, new THREE.MeshBasicMaterial({ map: posterTexture('ice'), toneMapped: false }), { x: ST.x1 + 0.046, y: 1.98, z: -4.95, ry: Math.PI / 2 });
  sidePoster.renderOrder = 3; store.add(sidePoster);
  for (let i = 0; i < 5; i++) {
    store.add(box(0.024, 0.02, 0.4, darkFrame, { x: ST.x1 + 0.032, y: 2.78 - i * 0.06, z: -4.95, edge: false, cast: false }));
  }
  cyl(0.038, 0.038, H_OUT - 0.2, toon(0x31525f), { x: ST.x1 + 0.055, y: 0.14 + (H_OUT - 0.2) / 2, z: ST.z0 + 0.42, hull: 1.12, seg: 10 });
  buildACUnit(store, ST.x1 + 0.23, 0.14 + 0.33, -5.72, Math.PI / 2, { w: 0.76, h: 0.6, d: 0.34 });
  // back wall: lamp over the service door + vent slats
  store.add(box(0.3, 0.06, 0.2, darkFrame, { x: -1.15, y: 2.46, z: ST.z0 - 0.12 }));
  store.add(sphere(0.055, basic(0xffe2a6, { toneMapped: false }), { x: -1.15, y: 2.38, z: ST.z0 - 0.17, seg: 10, rings: 7 }));
  addGlow(store, -1.15, 2.38, ST.z0 - 0.24, [1.3, 1.3], 0xffc178, 0.32);
  for (let i = 0; i < 6; i++) {
    store.add(box(0.62, 0.022, 0.024, darkFrame, { x: 0.75, y: 2.7 - i * 0.055, z: ST.z0 - 0.024, edge: false, cast: false }));
  }
  // downpipes at corners
  cyl(0.045, 0.045, 3.28, toon(0x31525f), { x: ST.x0 - 0.07, y: 1.78, z: ST.z0 + 0.22, hull: 1.12, seg: 10 });
  cyl(0.045, 0.045, 3.28, toon(0x31525f), { x: ST.x1 + 0.06, y: 1.78, z: ST.z0 + 0.22, hull: 1.12, seg: 10 });
  cyl(0.045, 0.045, 3.28, toon(0x31525f), { x: ST.x0 - 0.06, y: 1.78, z: ST.z1 - 0.12, hull: 1.12, seg: 10 });

  // roof slab + parapet
  store.add(box(ST.x1 - ST.x0 + 0.26, 0.17, ST.z1 - ST.z0 + 0.26, roofMat, { x: cx, y: ST.roof + 0.085, z: cz }));
  const parH = 0.25, parY = ST.roof + 0.17 + parH / 2;
  const pw = ST.x1 - ST.x0 + 0.26, pd = ST.z1 - ST.z0 + 0.26;
  store.add(box(pw, parH, 0.1, roofEdge, { x: cx, y: parY, z: ST.z1 + 0.08 }));
  store.add(box(pw, parH, 0.1, roofEdge, { x: cx, y: parY, z: ST.z0 - 0.08 }));
  store.add(box(0.1, parH, pd, roofEdge, { x: ST.x1 + 0.08, y: parY, z: cz }));
  store.add(box(0.1, parH, pd, roofEdge, { x: ST.x0 - 0.08, y: parY, z: cz }));
  // roof surface
  store.add(box(pw - 0.22, 0.04, pd - 0.22, toon(0x516178), { x: cx, y: ST.roof + 0.2, z: cz, edge: false }));

  /* ------------------------------------------------------------------ */
  /* Floor, ceiling, interior backdrops                                  */
  /* ------------------------------------------------------------------ */
  const iosW = ST.ix1 - ST.ix0;
  const iosD = ST.iz1 - ST.iz0;
  const iocx = (ST.ix0 + ST.ix1) / 2;
  const iocz = (ST.iz0 + ST.iz1) / 2;
  store.add(box(iosW, 0.1, iosD, intFloorMat, { x: iocx, y: F - 0.05, z: iocz, edge: false, cast: false }));
  // floor base thickness edge
  store.add(box(iosW, 0.08, 0.07, tealMat, { x: iocx, y: F - 0.05, z: ST.iz1 + 0.015, edge: false }));
  const ceilMat = basic(0xffedcc, { toneMapped: true });
  const ceil = plane(iosW, iosD, ceilMat, { x: iocx, y: CEIL, z: iocz, rx: Math.PI / 2 });
  store.add(ceil);
  // interior walls
  store.add(plane(iosW, CEIL - F, intWallMat, { x: iocx, y: (CEIL + F) / 2, z: ST.iz0 + 0.012 }));
  const lwall = plane(iosD, CEIL - F, intWallMat, { x: ST.ix0 + 0.012, y: (CEIL + F) / 2, z: iocz, ry: Math.PI / 2 });
  store.add(lwall);
  // right interior header / front header inside faces
  store.add(plane(iosW, 0.42, intWallMat, { x: iocx, y: 2.68, z: ST.z1 - 0.15, ry: Math.PI }));
  store.add(plane(iosD, 0.42, intWallMat, { x: ST.ix1 - 0.06, y: 2.68, z: iocz, ry: -Math.PI / 2 }));
  // low ceiling beams for depth
  for (const z of [-5.2, -3.6, -2.0, -0.4]) {
    store.add(box(iosW, 0.07, 0.09, toon(0xe6d6b9), { x: iocx, y: CEIL - 0.04, z, edge: false, cast: false }));
  }

  /* ------------------------------------------------------------------ */
  /* Glazing                                                             */
  /* ------------------------------------------------------------------ */
  const glassBase = new THREE.MeshBasicMaterial({ color: 0xc4e5ff, transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide });
  const glassBase2 = new THREE.MeshBasicMaterial({ color: 0xd5eeff, transparent: true, opacity: 0.045, depthWrite: false, side: THREE.DoubleSide });

  const xw0 = ST.ix0, xw1 = DOOR.x0 - 0.12;
  const fw = xw1 - xw0, fcx = (xw0 + xw1) / 2;
  const gh = ST.glassY1 - ST.glassY0, gcy = (ST.glassY1 + ST.glassY0) / 2;
  const zGlass = ST.z1 - 0.112;
  // frame members front
  const fFrameZ = ST.z1 - 0.08;
  for (const x of [xw0 + 0.035, -3.15, -1.82, xw1 - 0.035]) {
    store.add(box(0.065, gh + 0.04, 0.11, frameMat, { x, y: gcy, z: fFrameZ }));
  }
  store.add(box(fw + 0.08, 0.07, 0.12, frameMat, { x: fcx, y: ST.glassY0 + 0.01, z: fFrameZ }));
  store.add(box(fw + 0.08, 0.075, 0.12, frameMat, { x: fcx, y: ST.glassY1 - 0.01, z: fFrameZ }));
  // window sill (teal) inside
  store.add(box(fw, 0.05, 0.16, tealMat, { x: fcx, y: ST.glassY0 + 0.045, z: ST.z1 - 0.17, edge: false, cast: false }));
  // glass
  store.add(plane(fw - 0.1, gh - 0.06, glassBase, { x: fcx, y: gcy, z: zGlass }));
  const glFront = plane(fw - 0.1, gh - 0.06, glassRainMaterial({ cols: 5.4, opacity: 0.95 }), { x: fcx, y: gcy, z: zGlass + 0.004 });
  glFront.renderOrder = 11; store.add(glFront);
  refs.glassFront = glFront;

  // right glazing
  const zw0 = -4.5, zw1 = 0.72;
  const rw = zw1 - zw0, rcz = (zw0 + zw1) / 2;
  const xGlass = ST.x1 - 0.078;
  const rFrameX = ST.x1 - 0.05;
  for (const z of [zw0 + 0.01, -2.76, -1.02, zw1 - 0.01]) {
    store.add(box(0.11, gh + 0.04, 0.065, frameMat, { x: rFrameX, y: gcy, z }));
  }
  store.add(box(0.12, 0.07, rw + 0.02, frameMat, { x: rFrameX, y: ST.glassY0 + 0.01, z: rcz }));
  store.add(box(0.12, 0.075, rw + 0.02, frameMat, { x: rFrameX, y: ST.glassY1 - 0.01, z: rcz }));
  store.add(box(0.16, 0.05, rw, tealMat, { x: ST.x1 - 0.17, y: ST.glassY0 + 0.045, z: rcz, edge: false, cast: false }));
  store.add(plane(rw - 0.08, gh - 0.06, glassBase2, { x: xGlass, y: gcy, z: rcz, ry: Math.PI / 2 }));
  const glRight = plane(rw - 0.08, gh - 0.06, glassRainMaterial({ cols: 6.5, opacity: 0.9, flip: true }), { x: xGlass + 0.004, y: gcy, z: rcz, ry: Math.PI / 2 });
  glRight.renderOrder = 11; store.add(glRight);
  refs.glassRight = glRight;

  /* ------------------------------------------------------------------ */
  /* Automatic sliding doors                                             */
  /* ------------------------------------------------------------------ */
  const doorRoot = new THREE.Group(); doorRoot.userData.dynamic = true; store.add(doorRoot);
  // jambs + top rail + threshold
  store.add(box(0.07, gh + 0.04, 0.14, frameMat, { x: DOOR.x0 - 0.015, y: gcy, z: ST.z1 - 0.06 }));
  store.add(box(0.07, gh + 0.04, 0.14, frameMat, { x: DOOR.x1 + 0.015, y: gcy, z: ST.z1 - 0.06 }));
  store.add(box(DOOR.x1 - DOOR.x0 + 0.14, 0.085, 0.15, frameMat, { x: DOOR.cx, y: ST.glassY1 - 0.005, z: ST.z1 - 0.065 }));
  store.add(box(DOOR.x1 - DOOR.x0 + 0.1, 0.05, 0.18, toon(0x384a58), { x: DOOR.cx, y: 0.165, z: ST.z1 - 0.03 }));
  // floor threshold track
  store.add(box(DOOR.x1 - DOOR.x0, 0.015, 0.14, steelMat, { x: DOOR.cx, y: 0.193, z: ST.z1 - 0.01, edge: false }));

  const panelW = 0.75, panelH = 2.08, panelZ = DOOR.z;
  const doorGlass = new THREE.MeshBasicMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide });
  function makeDoorPanel(hasSensorSticker) {
    const g = new THREE.Group();
    const th = 0.05;
    const fm = frameMat;
    g.add(box(0.05, panelH, th, fm, { x: -(panelW / 2 - 0.025), y: 0, z: 0 }));
    g.add(box(0.05, panelH, th, fm, { x: panelW / 2 - 0.025, y: 0, z: 0 }));
    g.add(box(panelW - 0.1, 0.055, th, fm, { x: 0, y: panelH / 2 - 0.03, z: 0 }));
    g.add(box(panelW - 0.1, 0.06, th, fm, { x: 0, y: -panelH / 2 + 0.03, z: 0 }));
    // thin push bar
    g.add(box(panelW - 0.2, 0.035, 0.03, steelMat, { x: 0, y: 0.55, z: 0.045, edge: false }));
    const gw = panelW - 0.1, gh2 = panelH - 0.12;
    g.add(plane(gw, gh2, doorGlass, { x: 0, y: 0, z: 0 }));
    const rain = plane(gw, gh2, glassRainMaterial({ cols: 2.0, opacity: 0.9 }), { x: 0, y: 0, z: 0.006 });
    rain.renderOrder = 12; g.add(rain);
    if (hasSensorSticker) {
      const st = new THREE.MeshBasicMaterial({ map: autoDoorSticker(), transparent: true, toneMapped: false });
      g.add(plane(0.3, 0.08, st, { x: 0, y: 0.76, z: 0.032 }));
    }
    return g;
  }
  const leftClosedX = DOOR.x0 + panelW / 2 - 0.005;
  const rightClosedX = DOOR.x1 - panelW / 2 + 0.005;
  const doorLeft = makeDoorPanel(false);
  const doorRight = makeDoorPanel(true);
  doorLeft.position.set(leftClosedX, 0.34 + panelH / 2, panelZ);
  doorRight.position.set(rightClosedX, 0.34 + panelH / 2, panelZ);
  doorRoot.add(doorLeft, doorRight);
  refs.door.left = doorLeft; refs.door.right = doorRight;
  refs.door.leftClosedX = leftClosedX; refs.door.rightClosedX = rightClosedX;
  refs.door.travel = 0.55;
  // sensor + LED
  store.add(box(0.3, 0.075, 0.11, toon(0x243440), { x: DOOR.cx, y: ST.glassY1 - 0.02, z: ST.z1 + 0.06 }));
  const ledMat = basic(0x8bffb4, { toneMapped: false });
  store.add(box(0.028, 0.028, 0.015, ledMat, { x: DOOR.cx + 0.07, y: ST.glassY1 - 0.02, z: ST.z1 + 0.122, edge: false, cast: false }));
  refs.door.ledMat = ledMat;
  // warm light spilling out when the door opens
  const spillTex = canvasTexture(256, 256, (g, W, H) => {
    const grd = g.createRadialGradient(W / 2, H * 0.18, 0, W / 2, H * 0.18, H * 0.86);
    grd.addColorStop(0, 'rgba(255,206,140,.95)');
    grd.addColorStop(0.4, 'rgba(255,186,110,.42)');
    grd.addColorStop(1, 'rgba(255,170,90,0)');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
  });
  const spillMat = new THREE.MeshBasicMaterial({ map: spillTex, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const spill = plane(3.4, 2.5, spillMat, { x: DOOR.cx, y: 0.152, z: 2.0, rx: -Math.PI / 2 });
  spill.renderOrder = 6;
  store.add(spill);
  refs.door.spillMat = spillMat;

  /* ------------------------------------------------------------------ */
  /* Canopy + main signs                                                 */
  /* ------------------------------------------------------------------ */
  const canopy = toon(0x23636b);
  store.add(box(7.24, 0.085, 0.86, canopy, { x: -1.10, y: 2.54, z: 1.35 }));
  store.add(box(0.86, 0.085, 8.28, canopy, { x: 2.07, y: 2.54, z: -2.35 }));
  // underside cream panels
  const under = toon(0xf3dfbd, { emissive: 0x7d5c33, emissiveIntensity: 0.28 });
  store.add(box(7.14, 0.022, 0.78, under, { x: -1.10, y: 2.493, z: 1.35, edge: false, cast: false }));
  store.add(box(0.78, 0.022, 8.20, under, { x: 2.06, y: 2.493, z: -2.35, edge: false, cast: false }));
  // orange fascia edges
  store.add(box(7.26, 0.075, 0.045, orangeMat, { x: -1.10, y: 2.535, z: 1.79 }));
  store.add(box(0.045, 0.075, 8.30, orangeMat, { x: 2.515, y: 2.535, z: -2.35 }));
  store.add(box(0.045, 0.075, 0.86, orangeMat, { x: -4.72, y: 2.535, z: 1.35 }));
  // white trim line under fascia
  store.add(box(7.24, 0.02, 0.03, creamMat, { x: -1.10, y: 2.495, z: 1.80, edge: false }));
  store.add(box(0.03, 0.02, 8.28, creamMat, { x: 2.52, y: 2.495, z: -2.35, edge: false }));

  // downlights
  const bulbMat = basic(0xfff0c5, { toneMapped: false });
  const discGeo = new THREE.CircleGeometry(0.085, 18);
  for (const x of [-3.7, -2.2, -0.7, 0.8, 2.05]) {
    const d = new THREE.Mesh(discGeo, bulbMat);
    d.rotation.x = Math.PI / 2; d.position.set(x, 2.481, 1.36); store.add(d);
  }
  for (const z of [-5.3, -3.8, -2.3, -0.8, 0.7]) {
    const d = new THREE.Mesh(discGeo, bulbMat);
    d.rotation.x = Math.PI / 2; d.position.set(2.06, 2.481, z); store.add(d);
  }
  // visible fittings
  for (const x of [-3.7, -2.2, -0.7, 0.8, 2.05]) {
    store.add(cyl(0.1, 0.11, 0.025, toon(0x2d454f), { x, y: 2.477, z: 1.36, seg: 16, edge: false, cast: false }));
  }
  for (const z of [-5.3, -3.8, -2.3, -0.8, 0.7]) {
    store.add(cyl(0.1, 0.11, 0.025, toon(0x2d454f), { x: 2.06, y: 2.477, z, seg: 16, edge: false, cast: false }));
  }

  // sign front
  store.add(box(5.95, 0.79, 0.12, frameMat, { x: -1.44, y: 3.0, z: 1.045 }));
  store.add(box(5.77, 0.62, 0.02, toon(0xfff1dc, { emissive: 0xffd9a0, emissiveIntensity: 0.35 }), { x: -1.44, y: 3.0, z: 1.11, edge: false }));
  const signFrontMat = new THREE.MeshBasicMaterial({ map: storeSignFront(), toneMapped: false });
  const signFront = plane(5.8, 0.66, signFrontMat, { x: -1.44, y: 3.0, z: 1.122 });
  signFront.renderOrder = 3; store.add(signFront);
  refs.flickerMats.signFront = signFrontMat;
  addGlow(store, -1.44, 3.0, 1.18, [7.6, 2.1], 0xffd59d, 0.11);

  // sign right side
  store.add(box(0.12, 0.79, 6.08, frameMat, { x: 1.78, y: 3.0, z: -2.72 }));
  store.add(box(0.02, 0.62, 5.92, toon(0xfff1dc, { emissive: 0xffd9a0, emissiveIntensity: 0.35 }), { x: 1.846, y: 3.0, z: -2.72, edge: false }));
  const signSideMat = new THREE.MeshBasicMaterial({ map: storeSignSide(), toneMapped: false });
  const signSide = plane(5.95, 0.66, signSideMat, { x: 1.86, y: 3.0, z: -2.72, ry: Math.PI / 2 });
  signSide.renderOrder = 3; store.add(signSide);
  refs.flickerMats.signSide = signSideMat;
  addGlow(store, 1.95, 3.0, -2.72, [2.1, 7.7], 0x9fe2e0, 0.09);

  /* ------------------------------------------------------------------ */
  /* Interior: ceiling light panels                                      */
  /* ------------------------------------------------------------------ */
  const lightPanelMat = basic(0xfff7e4, { toneMapped: false });
  const rowX = [-4.0, -2.4, -0.8, 0.8];
  for (const lx of rowX) {
    for (const lz of [-5.15, -3.45, -1.75, -0.15]) {
      store.add(box(0.26, 0.03, 1.12, lightPanelMat, { x: lx, y: CEIL - 0.075, z: lz, edge: false, cast: false }));
      store.add(box(0.32, 0.022, 1.18, toon(0xe1cfae), { x: lx, y: CEIL - 0.055, z: lz, edge: false, cast: false }));
      store.add(box(0.245, 0.032, 1.10, lightPanelMat, { x: lx, y: CEIL - 0.078, z: lz, edge: false, cast: false }));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Interior: drinks cooler (back wall)                                 */
  /* ------------------------------------------------------------------ */
  {
    const c0 = -4.26, c1 = -1.14, W = c1 - c0, cxm = (c0 + c1) / 2;
    const y0 = F, y1 = 2.45, H = y1 - y0;
    const zb = ST.iz0, zf = -5.56, depth = zf - zb, zc = (zb + zf) / 2;
    const cbody = toon(0x1e4050);
    // carcass
    store.add(box(0.06, H, depth, cbody, { x: c0 + 0.03, y: y0 + H / 2, z: zc }));
    store.add(box(0.06, H, depth, cbody, { x: c1 - 0.03, y: y0 + H / 2, z: zc }));
    store.add(box(W, 0.12, depth, cbody, { x: cxm, y: y1 - 0.06, z: zc }));
    store.add(box(W, 0.22, depth, cbody, { x: cxm, y: y0 + 0.11, z: zc }));
    // luminous interior back panel
    const backGlow = new THREE.MeshBasicMaterial({ color: 0xfff4d9, toneMapped: false });
    store.add(plane(W - 0.1, H - 0.38, backGlow, { x: cxm, y: y0 + 0.22 + (H - 0.34) / 2, z: zb + 0.06 }));
    // shelves
    const shelfYs = [0.7, 1.1, 1.5, 1.9];
    for (const sy of shelfYs) {
      store.add(box(W - 0.12, 0.035, 0.42, toon(0xece6d9, { emissive: 0x7a6b52, emissiveIntensity: 0.4 }), { x: cxm, y: sy, z: zb + 0.24, edge: false, cast: false }));
      store.add(box(W - 0.12, 0.018, 0.025, toon(0xbbd3d9), { x: cxm, y: sy + 0.024, z: zb + 0.455, edge: false, cast: false }));
    }
    // bottles and cartons
    const drinkColors = [0xf25c4d, 0x3fa9e6, 0x59c17b, 0xf6b54a, 0xf17fa6, 0x8c6be0, 0xf0ead8, 0x54cbc5, 0xffd85a, 0xff8a4c, 0x67b8ff, 0xe86a52];
    const cols = 16;
    for (let ci = 0; ci < cols; ci++) {
      const x = c0 + 0.19 + ci * ((W - 0.38) / (cols - 1));
      for (let ri = 0; ri < 4; ri++) {
        const sy = shelfYs[ri] + 0.02;
        const color = drinkColors[(ci * 3 + ri * 5 + (ci % 2)) % drinkColors.length];
        if (ri === 0) {
          // milk / juice cartons
          const bh = 0.23, bw = 0.14, bd = 0.14;
          stock.addBox(x, sy + bh / 2, zb + 0.27, bw, bh, bd, color, 0, 0.32);
          stock.addBox(x, sy + bh + 0.012, zb + 0.27, bw * 0.62, 0.03, bd * 0.62, 0xf8f2e4, 0, 0.3);
          stock.addBox(x, sy + bh * 0.56, zb + 0.345, bw * 0.72, bh * 0.28, 0.012, 0xfdf7e8, 0, 0.3);
        } else {
          const bh = ri === 3 ? 0.25 : 0.22;
          stock.addCyl(x, sy + bh / 2, zb + 0.27, 0.047, bh, color, 0.3);
          stock.addCyl(x, sy + bh + 0.015, zb + 0.27, 0.033, 0.035, 0xf8f4e6, 0.35);
          stock.addCyl(x, sy + bh * 0.55, zb + 0.27, 0.048, 0.085, 0xfff6e4, 0.3);
        }
      }
    }
    // door frames + glass
    const dW = W / 5;
    for (let i = 0; i <= 5; i++) {
      store.add(box(0.045, H - 0.36, 0.06, cbody, { x: c0 + i * dW, y: y0 + 0.22 + (H - 0.36) / 2, z: zf + 0.015 }));
    }
    store.add(box(W, 0.06, 0.06, cbody, { x: cxm, y: y1 - 0.19, z: zf + 0.015 }));
    store.add(box(W, 0.06, 0.06, cbody, { x: cxm, y: y0 + 0.27, z: zf + 0.015 }));
    const cGlass = new THREE.MeshBasicMaterial({ color: 0xc8edff, transparent: true, opacity: 0.09, depthWrite: false, side: THREE.DoubleSide });
    for (let i = 0; i < 5; i++) {
      const dx = c0 + (i + 0.5) * dW;
      store.add(plane(dW - 0.06, H - 0.48, cGlass, { x: dx, y: y0 + 0.22 + (H - 0.34) / 2, z: zf + 0.03 }));
      // handle
      store.add(cyl(0.013, 0.013, 0.42, steelMat, { x: dx + dW * 0.34, y: y0 + 1.12, z: zf + 0.07, seg: 8, edge: false, cast: false }));
      store.add(box(0.04, 0.025, 0.04, steelMat, { x: dx + dW * 0.34, y: y0 + 1.33, z: zf + 0.055, edge: false, cast: false }));
    }
    // header lightbox
    const headMat = new THREE.MeshBasicMaterial({ map: coolerHeaderTexture(), toneMapped: false });
    store.add(box(W + 0.06, 0.32, 0.09, cbody, { x: cxm, y: 2.64, z: zf - 0.03 }));
    store.add(plane(W - 0.02, 0.28, headMat, { x: cxm, y: 2.64, z: zf + 0.022 }));
  }

  /* ------------------------------------------------------------------ */
  /* Interior: staff door, lockers, ATM, clock                           */
  /* ------------------------------------------------------------------ */
  {
    const zWall = ST.iz0 + 0.035;
    // staff door
    const dx = -0.57, dw = 0.82, dh = 1.96;
    store.add(box(dw, dh, 0.055, toon(0xb7c7c9, { emissive: 0x4d5150, emissiveIntensity: 0.2 }), { x: dx, y: F + dh / 2, z: zWall }));
    store.add(box(0.07, dh + 0.1, 0.08, frameMat, { x: dx - dw / 2 - 0.035, y: F + dh / 2, z: zWall + 0.01 }));
    store.add(box(0.07, dh + 0.1, 0.08, frameMat, { x: dx + dw / 2 + 0.035, y: F + dh / 2, z: zWall + 0.01 }));
    store.add(box(dw + 0.16, 0.07, 0.08, frameMat, { x: dx, y: F + dh + 0.035, z: zWall + 0.01 }));
    store.add(box(0.58, 0.55, 0.02, toon(0x9db0b5), { x: dx, y: F + 0.48, z: zWall + 0.035 }));
    store.add(box(0.58, 0.55, 0.02, toon(0x9db0b5), { x: dx, y: F + 1.12, z: zWall + 0.035 }));
    store.add(box(0.25, 0.27, 0.02, darkGlass, { x: dx, y: F + 1.72, z: zWall + 0.04 }));
    store.add(box(0.025, 0.15, 0.035, steelMat, { x: dx + 0.3, y: F + 1.02, z: zWall + 0.065 }));
    const staffMat = new THREE.MeshBasicMaterial({ map: staffOnlyTexture(), toneMapped: true });
    store.add(plane(0.33, 0.125, staffMat, { x: dx, y: F + 1.38, z: zWall + 0.07 }));
    // lockers
    const lx = 0.42, lw = 0.8, lh = 1.84, ld = 0.34, lz = zWall + ld / 2;
    store.add(box(lw, lh, ld, toon(0x9ab8bb, { emissive: 0x476165, emissiveIntensity: 0.25 }), { x: lx, y: F + lh / 2, z: lz }));
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        const px = lx - lw / 4 + i * lw / 2;
        const py = F + (j === 0 ? lh * 0.25 : lh * 0.75);
        store.add(box(lw / 2 - 0.05, lh / 2 - 0.05, 0.025, toon(0xb7d0d0), { x: px, y: py, z: lz + ld / 2 + 0.012 }));
        for (let k = 0; k < 4; k++) {
          store.add(box(0.2, 0.018, 0.012, darkFrame, { x: px, y: py + 0.4 - k * 0.055, z: lz + ld / 2 + 0.029, edge: false, cast: false }));
        }
        store.add(box(0.03, 0.1, 0.025, steelMat, { x: px + (i === 0 ? 0.13 : -0.13), y: py - 0.02, z: lz + ld / 2 + 0.035, edge: false }));
      }
    }
    // boxes on lockers
    store.add(box(0.6, 0.22, 0.26, toon(0xc7a273), { x: 0.38, y: F + lh + 0.11, z: lz }));
    store.add(box(0.42, 0.17, 0.22, toon(0xd4b383), { x: 0.48, y: F + lh + 0.31, z: lz }));
    store.add(box(0.62, 0.03, 0.27, toon(0x8b6a44), { x: 0.38, y: F + lh + 0.12, z: lz, edge: false, cast: false }));

    // ATM
    const ax = 1.18, az = ST.iz0 + 0.24;
    store.add(box(0.62, 1.58, 0.42, toon(0xd7dfe2, { emissive: 0x555d5f, emissiveIntensity: 0.22 }), { x: ax, y: F + 0.79, z: az }));
    store.add(box(0.52, 0.34, 0.03, toon(0x2d4858), { x: ax, y: F + 1.24, z: az + 0.225 }));
    store.add(box(0.42, 0.24, 0.02, basic(0x7fe8ef, { toneMapped: false }), { x: ax, y: F + 1.25, z: az + 0.245, edge: false, cast: false }));
    store.add(box(0.46, 0.08, 0.06, toon(0x1e6970), { x: ax, y: F + 1.48, z: az + 0.225 }));
    store.add(box(0.34, 0.09, 0.04, toon(0x5a6c7a), { x: ax, y: F + 0.94, z: az + 0.225 }));
    for (let k = 0; k < 4; k++) {
      for (let j = 0; j < 3; j++) {
        store.add(box(0.05, 0.035, 0.02, toon(0xc7d4da), { x: ax - 0.12 + k * 0.08, y: F + 1.0 + j * 0.055, z: az + 0.25, edge: false, cast: false }));
      }
    }
    const atmMat = new THREE.MeshBasicMaterial({ map: labelTex('ATM', '#2a7a81', '#f3fbf6', 192, 64, 42), toneMapped: false });
    store.add(plane(0.36, 0.12, atmMat, { x: ax, y: F + 0.55, z: az + 0.215 }));
    // clock
    const cy = 2.56, cz = ST.iz0 + 0.07;
    store.add(cyl(0.175, 0.175, 0.055, toon(0x1f5a62), { x: -0.55, y: cy, z: cz, rx: Math.PI / 2, seg: 24, edge: false }));
    const clkMat = new THREE.MeshBasicMaterial({ map: clockTexture(), toneMapped: false });
    store.add(plane(0.33, 0.33, clkMat, { x: -0.55, y: cy, z: cz + 0.036 }));
    // back wall poster
    const bp = makePoster(posterTexture('rainy'), 0.44, 0.62, 0.42, 2.5, ST.iz0 + 0.03);
    store.add(bp);
  }

  /* ------------------------------------------------------------------ */
  /* Interior: bento / onigiri open case on the left wall                */
  /* ------------------------------------------------------------------ */
  {
    const z0 = -5.5, z1 = -1.0, L = z1 - z0, zc = (z0 + z1) / 2;
    const bx = -4.13;
    store.add(box(0.62, 0.42, L, creamMat, { x: bx, y: F + 0.21, z: zc }));
    store.add(box(0.03, 0.22, L - 0.06, shelfTeal, { x: -3.81, y: F + 0.14, z: zc, edge: false }));
    store.add(box(0.06, 1.56, L, toon(0xe2ceb0, { emissive: 0x7c603f, emissiveIntensity: 0.32 }), { x: -4.43, y: F + 0.42 + 0.78, z: zc }));
    // end panels
    for (const ez of [z0 + 0.03, z1 - 0.03]) {
      store.add(box(0.62, 1.55, 0.06, creamMat, { x: bx, y: F + 0.42 + 0.775, z: ez }));
      store.add(box(0.63, 0.08, 0.065, tealMat, { x: bx, y: F + 0.45, z: ez, edge: false }));
    }
    // back glow
    store.add(plane(L - 0.08, 1.2, basic(0xfff1cf, { toneMapped: false }), { x: -4.39, y: F + 1.26, z: zc, ry: Math.PI / 2 }));
    // canopy + lightbox strip
    store.add(box(0.66, 0.16, L, tealMat, { x: -4.11, y: F + 1.68, z: zc }));
    store.add(box(0.07, 0.035, L - 0.15, basic(0xfff8e4, { toneMapped: false }), { x: -3.9, y: F + 1.585, z: zc, edge: false, cast: false }));
    const stripMat = new THREE.MeshBasicMaterial({ map: bentoStripTexture(), toneMapped: false });
    store.add(plane(L - 0.12, 0.31, stripMat, { x: -3.772, y: F + 1.73, z: zc, ry: Math.PI / 2 }));
    // shelf boards
    const tiers = [
      { y: 0.0, xFront: -3.81, top: F + 0.42 },
      { y: 0.46, depth: 0.48 },
      { y: 0.73, depth: 0.4 },
      { y: 1.0, depth: 0.33 },
    ];
    // bottom deck top already at F+0.42
    for (let i = 1; i <= 3; i++) {
      const d = tiers[i].depth, y = F + 0.42 + tiers[i].y;
      store.add(box(d, 0.035, L - 0.12, toon(0xf2e7d2, { emissive: 0x8a7757, emissiveIntensity: 0.32 }), { x: -4.42 + d / 2, y, z: zc, edge: false, cast: false }));
      store.add(box(0.02, 0.045, L - 0.12, orangeMat, { x: -4.42 + d + 0.005, y: y + 0.012, z: zc, edge: false, cast: false }));
      // price strip facing +x
      const strip = plane(L - 0.14, 0.055, priceMat, { x: -4.42 + d + 0.018, y: y - 0.005, z: zc, ry: Math.PI / 2 });
      strip.renderOrder = 4; store.add(strip);
    }
    {
      const strip0 = plane(L - 0.14, 0.055, priceMat, { x: -3.79, y: F + 0.375, z: zc, ry: Math.PI / 2 });
      strip0.renderOrder = 4; store.add(strip0);
    }

    // bento boxes on bottom deck (two columns)
    const foods = [0xf28a4b, 0xf26a5c, 0xd58e45, 0xf2c64d, 0xe57a5e, 0xc78648];
    const sides = [0x65b06e, 0xf2cf62, 0xec7b69, 0x9ac65c];
    const bentoTop = F + 0.42;
    let bi = 0;
    for (let col = 0; col < 2; col++) {
      for (let z = z0 + 0.26; z <= z1 - 0.2; z += 0.31) {
        const x = -4.27 + col * 0.28;
        stock.addBox(x, bentoTop + 0.02, z, 0.25, 0.04, 0.28, 0x1f2b32, 0, 0.22);
        stock.addBox(x - 0.05, bentoTop + 0.048, z - 0.03, 0.115, 0.022, 0.19, 0xfcf6e9, 0, 0.35);
        stock.addBox(x + 0.05, bentoTop + 0.05, z - 0.04, 0.095, 0.026, 0.13, foods[(bi * 3 + col) % foods.length], 0, 0.35);
        stock.addBox(x + 0.05, bentoTop + 0.05, z + 0.075, 0.095, 0.026, 0.075, sides[(bi * 2 + col) % sides.length], 0, 0.35);
        stock.addBox(x - 0.055, bentoTop + 0.058, z + 0.085, 0.07, 0.016, 0.05, 0xd65b54, 0, 0.36);
        bi++;
      }
    }

    // onigiri on tier 1
    const onigiriGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.06, 3, 1, false, Math.PI / 2);
    onigiriGeo.rotateZ(Math.PI / 2);
    const onigiriMat = toon(0xfdf8ec, { emissive: 0xa89e86, emissiveIntensity: 0.35 });
    const noriMat = toon(0x1c3a3a);
    const shelf1 = F + 0.42 + 0.46 + 0.02;
    for (let z = z0 + 0.28; z <= z1 - 0.22; z += 0.29) {
      for (let k = 0; k < 2; k++) {
        const ox = k === 0 ? -4.23 : -4.03;
        const g = new THREE.Group();
        const rice = mesh(onigiriGeo, onigiriMat, { hull: 1.07, cast: false });
        rice.position.y = 0.085; g.add(rice);
        const nori = box(0.064, 0.075, 0.055, noriMat, { y: 0.033, edge: false, cast: false });
        g.add(nori);
        // flavor sticker
        const fl = box(0.067, 0.02, 0.03, toon([0xf28b4c, 0xe94f73, 0x52ad7c, 0xf3c84e][mod(Math.round(z * 10) + k, 4)], { emissive: 0x6b4e30, emissiveIntensity: 0.3 }), { y: 0.107, z: 0.004, edge: false, cast: false });
        g.add(fl);
        g.position.set(ox, shelf1, z);
        store.add(g);
      }
    }
    // sandwiches on tier 2
    const sandGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.07, 3, 1, false, Math.PI / 2);
    sandGeo.rotateZ(Math.PI / 2);
    const sandMat = toon(0xf5e3b8, { emissive: 0x9c8455, emissiveIntensity: 0.3 });
    const shelf2 = F + 0.42 + 0.73 + 0.02;
    for (let z = z0 + 0.3; z <= z1 - 0.25; z += 0.36) {
      const g = new THREE.Group();
      const bread = mesh(sandGeo, sandMat, { hull: 1.06, cast: false });
      bread.position.y = 0.095; g.add(bread);
      const fill = box(0.076, 0.06, 0.07, toon([0x61b16f, 0xf1c84d, 0xec7b67][mod(Math.round(z * 7), 3)], { emissive: 0x4b4a30, emissiveIntensity: 0.2 }), { y: 0.06, edge: false, cast: false });
      g.add(fill);
      g.position.set(-4.2, shelf2, z);
      store.add(g);
    }
    // drinks / yoghurt on tier 3
    const shelf3 = F + 0.42 + 1.0 + 0.02;
    for (let z = z0 + 0.26; z <= z1 - 0.2; z += 0.24) {
      const c = [0xf17d9c, 0x5bb7e0, 0xf3d55f, 0x78c486, 0xf5efe0][mod(Math.round(z * 13), 5)];
      stock.addCyl(-4.25, shelf3 + 0.07, z, 0.045, 0.14, c, 0.33);
      stock.addCyl(-4.25, shelf3 + 0.15, z, 0.03, 0.025, 0xfdf8ec, 0.35);
      stock.addBox(-4.04, shelf3 + 0.09, z, 0.11, 0.18, 0.1, [0xf3ead6, 0xf4c35a, 0xf28b9a][mod(Math.round(z * 9), 3)], 0, 0.3);
    }
    // little ginger/condiment caddy at the end
    store.add(box(0.22, 0.12, 0.3, shelfTeal, { x: -3.68, y: F + 0.42 + 0.06, z: z1 - 0.25, edge: false }));
    store.add(box(0.16, 0.08, 0.2, toon(0xf2e4c7), { x: -3.68, y: F + 0.42 + 0.145, z: z1 - 0.25, edge: false }));
  }

  /* ------------------------------------------------------------------ */
  /* Interior: two central gondolas                                      */
  /* ------------------------------------------------------------------ */
  function buildGondola({ cx: gx, zStart, zEnd, height, headTex, kind }) {
    const L = zEnd - zStart, zc2 = (zStart + zEnd) / 2;
    const hw = 0.35;
    // base
    store.add(box(hw * 2, 0.14, L, shelfTeal, { x: gx, y: F + 0.07, z: zc2 }));
    store.add(box(hw * 2 - 0.03, 0.035, L - 0.02, creamMat, { x: gx, y: F + 0.158, z: zc2, edge: false, cast: false }));
    // spine and top
    store.add(box(0.06, height, L, shelfMat, { x: gx, y: F + height / 2, z: zc2 }));
    store.add(box(hw * 2 + 0.03, 0.04, L + 0.03, creamMat, { x: gx, y: F + height, z: zc2 }));
    // end panels (wood/cream)
    store.add(box(hw * 2, height + 0.05, 0.055, shelfMat, { x: gx, y: F + height / 2, z: zStart }));
    store.add(box(hw * 2, height + 0.05, 0.055, shelfMat, { x: gx, y: F + height / 2, z: zEnd }));
    // teal end stripes
    for (const ez of [zStart - 0.005, zEnd + 0.005]) {
      store.add(box(hw * 2 + 0.02, 0.07, 0.06, tealMat, { x: gx, y: F + 0.12, z: ez, edge: false }));
    }
    const shelfLevels = [F + 0.2, F + 0.5, F + 0.8, F + 1.1].filter((y) => y < F + height - 0.06);
    for (const sy of shelfLevels) {
      store.add(box(hw - 0.05, 0.032, L - 0.1, toon(0xf0e2c8, { emissive: 0x826842, emissiveIntensity: 0.28 }), { x: gx - 0.18, y: sy, z: zc2, edge: false, cast: false }));
      store.add(box(hw - 0.05, 0.032, L - 0.1, toon(0xf0e2c8, { emissive: 0x826842, emissiveIntensity: 0.28 }), { x: gx + 0.18, y: sy, z: zc2, edge: false, cast: false }));
      // price lips
      for (const s of [-1, 1]) {
        store.add(box(0.022, 0.045, L - 0.1, orangeMat, { x: gx + s * (hw - 0.039), y: sy + 0.012, z: zc2, edge: false, cast: false }));
        const strip = plane(L - 0.14, 0.05, priceMat, { x: gx + s * (hw - 0.026), y: sy - 0.006, z: zc2, ry: s * Math.PI / 2 });
        strip.renderOrder = 4; store.add(strip);
      }
    }
    // end header sign facing +z
    const hb = box(hw * 2 - 0.02, 0.23, 0.045, frameMat, { x: gx, y: F + height + 0.115, z: zEnd + 0.04 });
    store.add(hb);
    const hMat = new THREE.MeshBasicMaterial({ map: headTex, toneMapped: false });
    store.add(plane(hw * 2 - 0.07, 0.19, hMat, { x: gx, y: F + height + 0.115, z: zEnd + 0.066 }));

    // stock
    const warm = [0xf05a4f, 0xffb648, 0x4cb3e0, 0x65bd78, 0xf07fa4, 0xf0d264, 0x8f6dd6, 0xf08b4f, 0xe94e7a, 0x57c8c3, 0xff8e5a, 0x8acb5c];
    const cool = [0x6fb8e6, 0x93d5c8, 0xf3e7ca, 0xf1a37c, 0xa9a0dc, 0xef9bb3, 0x7ec97f, 0xf7d271, 0x5fb2c8, 0xd7ddea, 0xe58a62];
    const palette = kind === 'snacks' ? warm : cool;
    let k = kind === 'snacks' ? 1 : 7;
    for (let li = 0; li < shelfLevels.length; li++) {
      const sy = shelfLevels[li] + 0.02;
      for (const s of [-1, 1]) {
        const px = gx + s * 0.19;
        let z = zStart + 0.19;
        while (z < zEnd - 0.14) {
          k = (k * 7 + 5) % 97;
          const col = palette[k % palette.length];
          if (li === 0 && (k % 3 === 0 || kind === 'daily')) {
            // cup noodles / bottles
            if (kind === 'snacks' || (k % 2 === 0)) {
              const hCup = 0.145, rCup = 0.06;
              stock.addCyl(px, sy + hCup / 2, z, rCup, hCup, col, 0.26);
              stock.addCyl(px, sy + hCup + 0.008, z, rCup * 0.96, 0.022, 0xfcf4df, 0.34);
              stock.addCyl(px, sy + hCup * 0.52, z, rCup * 1.01, 0.07, 0xfff3d8, 0.26);
              z += 0.17;
              continue;
            } else {
              const bh = 0.21 + (k % 4) * 0.015;
              stock.addCyl(px, sy + bh / 2, z, 0.047, bh, col, 0.26);
              stock.addCyl(px, sy + bh + 0.014, z, 0.03, 0.035, 0xaed4dd, 0.35);
              stock.addCyl(px, sy + bh * 0.56, z, 0.049, 0.08, 0xfff5df, 0.26);
              z += 0.15;
              continue;
            }
          }
          const bh = kind === 'snacks' ? 0.19 + (k % 4) * 0.018 : 0.16 + (k % 3) * 0.03;
          const bw = 0.12, bd = 0.13;
          // main box
          stock.addBox(px, sy + bh / 2, z, bw, bh, bd, col, 0, 0.28);
          // label band + top flash
          stock.addBox(px + s * (bw / 2 + 0.002), sy + bh * 0.6, z, 0.006, bh * 0.32, bd * 0.8, 0xfdf4df, 0, 0.3);
          stock.addBox(px, sy + bh + 0.004, z, bw * 0.82, 0.012, bd * 0.82, palette[(k + 3) % palette.length], 0, 0.28);
          z += kind === 'snacks' ? 0.175 : 0.165;
        }
      }
    }
  }
  buildGondola({
    cx: -2.30, zStart: -4.95, zEnd: -2.15, height: 1.4, kind: 'snacks',
    headTex: categoryTexture('お菓子', 'SNACKS & SWEETS', '#fff3dc', '#6a3d2a', '#f08b4b'),
  });
  buildGondola({
    cx: -0.9, zStart: -4.85, zEnd: -2.45, height: 1.36, kind: 'daily',
    headTex: categoryTexture('麺・日用品', 'NOODLES & DAILY', '#e9f7f5', '#16535c', '#3fa6b0'),
  });

  /* ------------------------------------------------------------------ */
  /* Interior: magazine rack along the front window                      */
  /* ------------------------------------------------------------------ */
  {
    const rx0 = -4.4, rx1 = -2.52, rw2 = rx1 - rx0, rcx = (rx0 + rx1) / 2;
    store.add(box(rw2, 0.42, 0.44, creamMat, { x: rcx, y: F + 0.21, z: 0.4 }));
    store.add(box(rw2 - 0.04, 0.12, 0.025, shelfTeal, { x: rcx, y: F + 0.14, z: 0.628, edge: false }));
    store.add(box(rw2 + 0.02, 0.035, 0.5, shelfMat, { x: rcx, y: F + 0.435, z: 0.39 }));
    // tiers
    const atlas = magazineAtlas();
    const atlasMat = new THREE.MeshBasicMaterial({ map: atlas, toneMapped: false });
    const atlasCols = 4, atlasRows = 3;
    const cols = 7, cw = 0.238, step = (rw2 - 0.22) / (cols - 1);
    const rows = [
      { y: F + 0.52, z: 0.48, n: 0, tilt: -0.2 },
      { y: F + 0.72, z: 0.32, n: 1, tilt: -0.2 },
    ];
    for (const row of rows) {
      // shelf ledge
      store.add(box(rw2 - 0.06, 0.03, 0.14, shelfMat, { x: rcx, y: row.y - 0.165, z: row.z, edge: false, cast: false }));
      for (let i = 0; i < cols; i++) {
        const cell = (i + row.n * 5) % (atlasCols * atlasRows);
        const col = cell % atlasCols, ar = Math.floor(cell / atlasCols);
        const mg = new THREE.Group();
        // cover board (thin)
        mg.add(box(cw, 0.32, 0.018, toon(0xf3ead9), { y: 0, z: -0.012, edge: false, cast: false }));
        const geo = atlasPlaneGeometry(cw - 0.008, 0.312, atlasCols, atlasRows, col, ar);
        const cover = new THREE.Mesh(geo, atlasMat);
        cover.position.z = 0.001; mg.add(cover);
        mg.position.set(rx0 + 0.13 + i * step, row.y + ((i * 7 + row.n) % 3) * 0.006, row.z);
        mg.rotation.x = row.tilt - 0.02 * Math.sin(i * 2.1);
        store.add(mg);
      }
    }
    // header
    store.add(box(rw2 - 0.16, 0.22, 0.05, frameMat, { x: rcx, y: F + 0.97, z: 0.26 }));
    const magHead = new THREE.MeshBasicMaterial({ map: categoryTexture('雑誌・コミック', 'MAGAZINES & COMICS', '#fff3de', '#5a3a61', '#a67cc0'), toneMapped: false });
    store.add(plane(rw2 - 0.22, 0.19, magHead, { x: rcx, y: F + 0.97, z: 0.288 }));
    // support posts
    for (const px of [rx0 + 0.2, rx1 - 0.2]) {
      tubeBetween([px, F + 0.45, 0.27], [px, F + 0.86, 0.27], 0.02, frameMat, { parent: store, cast: false });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Interior: ice-cream chest freezer                                   */
  /* ------------------------------------------------------------------ */
  {
    const fx = 1.03, fz = -2.66, fw2 = 0.82, fd = 0.78, fh = 0.8;
    store.add(box(fw2, fh, fd, toon(0xe9f1f2, { emissive: 0x6b7474, emissiveIntensity: 0.25 }), { x: fx, y: F + fh / 2, z: fz }));
    store.add(box(fw2 + 0.01, 0.11, fd + 0.01, shelfTeal, { x: fx, y: F + 0.09, z: fz, edge: false }));
    store.add(box(fw2 + 0.02, 0.055, fd + 0.02, toon(0xd5e1e4), { x: fx, y: F + fh + 0.012, z: fz }));
    // inner glow well
    store.add(box(fw2 - 0.12, 0.015, fd - 0.12, basic(0xc4f4ff, { toneMapped: false }), { x: fx, y: F + fh + 0.045, z: fz, edge: false, cast: false }));
    // ice cream tubs and bars
    const cols = [0xf6a5bd, 0xffe696, 0x8fd8bd, 0xa8c9f0, 0xf5b36b, 0xddb1ef];
    let ii = 0;
    for (let ix = 0; ix < 5; ix++) {
      for (let iz = 0; iz < 3; iz++) {
        const x = fx - 0.28 + ix * 0.14, z = fz - 0.22 + iz * 0.22;
        if ((ix + iz) % 2 === 0) stock.addCyl(x, F + fh + 0.105, z, 0.052, 0.07, cols[ii % cols.length], 0.4);
        else stock.addBox(x, F + fh + 0.1, z, 0.12, 0.05, 0.085, cols[ii % cols.length], 0.2 * (ii % 3), 0.4);
        ii++;
      }
    }
    // sliding glass lid (two panes) + rails
    const lidGlass = new THREE.MeshBasicMaterial({ color: 0xc9f4ff, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
    store.add(plane(fw2 - 0.04, fd / 2 - 0.03, lidGlass, { x: fx, y: F + fh + 0.06, z: fz - fd / 4, rx: -Math.PI / 2 }));
    store.add(plane(fw2 - 0.04, fd / 2 - 0.03, lidGlass, { x: fx, y: F + fh + 0.06, z: fz + fd / 4, rx: -Math.PI / 2 }));
    store.add(box(fw2 - 0.02, 0.035, 0.03, shelfTeal, { x: fx, y: F + fh + 0.06, z: fz, edge: false }));
    // label facing the door (+z)
    const iceLabel = new THREE.MeshBasicMaterial({ map: labelTex('ICE  アイス', '#bfeefa', '#1d5570', 512, 128, 58), toneMapped: false });
    store.add(plane(fw2 - 0.14, 0.2, iceLabel, { x: fx, y: F + 0.56, z: fz + fd / 2 + 0.008 }));
    addGlow(store, fx, F + fh + 0.2, fz + 0.2, 0.9, 0x9ce7ff, 0.1);
  }

  /* ------------------------------------------------------------------ */
  /* Interior: checkout counter + register + oden + coffee + hot snacks  */
  /* ------------------------------------------------------------------ */
  const counterTop = 1.22;
  {
    const c0 = 0.52, c1 = 1.46, z0 = -2.02, z1 = -1.12;
    const cw2 = c1 - c0, cd = z1 - z0, ccx = (c0 + c1) / 2, ccz = (z0 + z1) / 2;
    const bodyH = 0.86;
    store.add(box(cw2, bodyH, cd, creamMat, { x: ccx, y: F + bodyH / 2, z: ccz }));
    store.add(box(cw2 + 0.07, 0.06, cd + 0.07, toon(0xbf996c, { emissive: 0x4e3824, emissiveIntensity: 0.15 }), { x: ccx, y: counterTop - 0.03, z: ccz }));
    // teal front panel & orange stripe
    store.add(box(cw2 - 0.06, 0.68, 0.028, shelfTeal, { x: ccx, y: F + 0.47, z: z1 + 0.014 }));
    store.add(box(cw2 - 0.06, 0.055, 0.032, orangeMat, { x: ccx, y: F + 0.22, z: z1 + 0.016, edge: false }));
    store.add(box(cw2 - 0.2, 0.4, 0.03, toon(0xf1e0bf, { emissive: 0x7c623d, emissiveIntensity: 0.25 }), { x: ccx, y: F + 0.54, z: z1 + 0.033 }));
    // small wave/rain decorative stripe on front panel
    for (let k = 0; k < 5; k++) {
      store.add(box(0.1, 0.03, 0.03, skyBlueMatCache(), { x: c0 + 0.18 + k * 0.14, y: F + 0.76, z: z1 + 0.036, edge: false, cast: false }));
    }
    // toe kick
    store.add(box(cw2 - 0.04, 0.1, 0.03, darkFrame, { x: ccx, y: F + 0.06, z: z1 + 0.012, edge: false }));

    // ---- register ----
    const rx = 0.66, rz = -1.52;
    store.add(box(0.25, 0.09, 0.27, darkFrame, { x: rx, y: counterTop + 0.045, z: rz }));
    store.add(box(0.07, 0.17, 0.07, darkFrame, { x: rx, y: counterTop + 0.17, z: rz - 0.05 }));
    const mon = new THREE.Group();
    mon.add(box(0.23, 0.17, 0.035, darkFrame, { x: 0, y: 0, z: 0 }));
    mon.add(plane(0.19, 0.12, basic(0x7fe7e2, { toneMapped: false }), { x: 0, y: 0, z: 0.019 }));
    // tiny register UI bars
    mon.add(plane(0.07, 0.025, basic(0xf9f5e6, { toneMapped: false }), { x: -0.045, y: 0.03, z: 0.0205, cast: false }));
    mon.add(plane(0.09, 0.018, basic(0x15546b, { toneMapped: false }), { x: 0.02, y: -0.025, z: 0.0205, cast: false }));
    mon.position.set(rx, counterTop + 0.32, rz - 0.06);
    mon.rotation.x = -0.22;
    store.add(mon);
    // customer-facing tiny display
    store.add(box(0.15, 0.085, 0.025, darkFrame, { x: rx + 0.16, y: counterTop + 0.13, z: rz + 0.13 }));
    store.add(plane(0.12, 0.05, basic(0x8cf0e8, { toneMapped: false }), { x: rx + 0.16, y: counterTop + 0.135, z: rz + 0.145 }));
    store.add(cyl(0.018, 0.018, 0.08, darkFrame, { x: rx + 0.16, y: counterTop + 0.04, z: rz + 0.13, seg: 8, edge: false }));
    // small tray + paper bag
    store.add(box(0.2, 0.025, 0.16, shelfTeal, { x: rx - 0.02, y: counterTop + 0.015, z: rz + 0.2, edge: false }));
    store.add(box(0.12, 0.012, 0.09, toon(0xfff4de), { x: rx - 0.02, y: counterTop + 0.033, z: rz + 0.2, edge: false, cast: false }));
    store.add(box(0.16, 0.2, 0.12, toon(0xf4ecda, { emissive: 0x6a5d48, emissiveIntensity: 0.2 }), { x: rx - 0.16, y: counterTop + 0.11, z: rz + 0.22, edge: false }));

    // ---- oden pot ----
    const ox = 0.93, oz = -1.45;
    store.add(box(0.31, 0.085, 0.35, steelMat, { x: ox, y: counterTop + 0.045, z: oz }));
    store.add(box(0.27, 0.012, 0.31, toon(0xc7863c, { emissive: 0x8c5826, emissiveIntensity: 0.65 }), { x: ox, y: counterTop + 0.094, z: oz, edge: false, cast: false }));
    // dividers
    for (const dz of [-0.06, 0.06]) {
      store.add(box(0.28, 0.04, 0.012, toon(0xdde5e9, { emissive: 0x555b5f, emissiveIntensity: 0.3 }), { x: ox, y: counterTop + 0.11, z: oz + dz, edge: false }));
    }
    store.add(box(0.012, 0.04, 0.32, toon(0xdde5e9, { emissive: 0x555b5f, emissiveIntensity: 0.3 }), { x: ox, y: counterTop + 0.11, z: oz, edge: false }));
    // oden items
    const daikonMat = toon(0xf8ebc2, { emissive: 0x8c7a4a, emissiveIntensity: 0.35 });
    const eggMat = toon(0xfff7e2, { emissive: 0x9d8d6b, emissiveIntensity: 0.3 });
    const konjacMat = toon(0x71605d, { emissive: 0x2a2120, emissiveIntensity: 0.3 });
    const fishMat = toon(0xf1b38b, { emissive: 0x85533a, emissiveIntensity: 0.3 });
    const stickMat = toon(0xead4a3);
    // cell (-x,-z) daikon, (+x,-z) eggs, (-x,+z) konjac, (+x,+z) fishcake/daikon
    for (const [dx, dz, kind, rot] of [
      [-0.07, -0.13, 'daikon', 0], [-0.015, -0.12, 'daikon', 0.3], [0.065, -0.13, 'egg', 0], [0.11, -0.05, 'egg', 0.2],
      [-0.07, 0.06, 'daikon', 0], [-0.07, 0.13, 'daikon', 0.2], [0.06, 0.08, 'konjac', 0.4], [0.11, 0.13, 'fish', 0],
      [-0.015, -0.04, 'egg', 0.1], [0.08, -0.035, 'daikon', 0],
    ]) {
      if (kind === 'daikon') {
        store.add(cyl(0.045, 0.045, 0.038, daikonMat, { x: ox + dx, y: counterTop + 0.112, z: oz + dz, seg: 14, hull: [1.08, 1.03, 1.08], cast: false }));
      } else if (kind === 'egg') {
        const e = sphere(0.045, eggMat, { x: ox + dx, y: counterTop + 0.11, z: oz + dz, hull: 1.1, seg: 12, rings: 8, cast: false });
        e.scale.set(1, 0.8, 0.8); store.add(e);
      } else if (kind === 'konjac') {
        const geo = new THREE.CylinderGeometry(0.05, 0.05, 0.035, 3, 1, false, Math.PI / 2);
        geo.rotateZ(Math.PI / 2);
        store.add(mesh(geo, konjacMat, { x: ox + dx, y: counterTop + 0.11, z: oz + dz, ry: rot, hull: 1.05, cast: false }));
      } else {
        store.add(cyl(0.042, 0.042, 0.06, fishMat, { x: ox + dx, y: counterTop + 0.115, z: oz + dz, seg: 12, hull: 1.08, cast: false }));
      }
    }
    // skewers
    for (const [dx, dz, ry] of [[-0.06, -0.1, 0.3], [0.07, 0.07, -0.3], [-0.02, 0.04, 0.9]]) {
      tubeBetween([ox + dx, counterTop + 0.11, oz + dz], [ox + dx + Math.sin(ry) * 0.2, counterTop + 0.2, oz + dz + Math.cos(ry) * 0.2], 0.007, stickMat, { parent: store, seg: 6, cast: false });
    }
    // glass lid, half open
    const lid = new THREE.MeshBasicMaterial({ color: 0xd4f0ff, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide });
    store.add(plane(0.29, 0.16, lid, { x: ox, y: counterTop + 0.185, z: oz - 0.09, rx: -1.15 }));
    const odenLbl = new THREE.MeshBasicMaterial({ map: labelTex('おでん', '#8e3f2f', '#ffeac6', 256, 88, 48), toneMapped: false });
    store.add(plane(0.2, 0.07, odenLbl, { x: ox, y: counterTop + 0.062, z: oz + 0.181 }));

    // ---- coffee machine ----
    const kx = 1.24, kz = -1.64;
    store.add(box(0.26, 0.44, 0.32, toon(0x2d3642), { x: kx, y: counterTop + 0.22, z: kz }));
    store.add(box(0.2, 0.2, 0.02, toon(0xf0e3cb), { x: kx, y: counterTop + 0.3, z: kz + 0.17, edge: false }));
    store.add(box(0.12, 0.08, 0.018, basic(0x7de4f2, { toneMapped: false }), { x: kx, y: counterTop + 0.34, z: kz + 0.184, edge: false, cast: false }));
    store.add(box(0.05, 0.045, 0.02, basic(0xffb45d, { toneMapped: false }), { x: kx + 0.07, y: counterTop + 0.27, z: kz + 0.184, edge: false, cast: false }));
    store.add(box(0.035, 0.035, 0.02, basic(0x8dffc1, { toneMapped: false }), { x: kx - 0.07, y: counterTop + 0.25, z: kz + 0.184, edge: false, cast: false }));
    store.add(box(0.2, 0.035, 0.14, toon(0x586572), { x: kx, y: counterTop + 0.07, z: kz + 0.14 }));
    // little spout and cup
    store.add(cyl(0.022, 0.022, 0.04, steelMat, { x: kx, y: counterTop + 0.22, z: kz + 0.13, seg: 8, edge: false }));
    store.add(cyl(0.043, 0.034, 0.085, toon(0xfff8ea, { emissive: 0x776c5a, emissiveIntensity: 0.3 }), { x: kx, y: counterTop + 0.135, z: kz + 0.13, seg: 14, hull: 1.08, cast: false }));
    store.add(cyl(0.044, 0.041, 0.018, toon(0x6b4a3a), { x: kx, y: counterTop + 0.186, z: kz + 0.13, seg: 14, edge: false, cast: false }));
    // top bean hopper
    store.add(box(0.19, 0.08, 0.22, toon(0x46606a), { x: kx, y: counterTop + 0.48, z: kz }));
    store.add(box(0.17, 0.035, 0.2, toon(0x8b5b39), { x: kx, y: counterTop + 0.535, z: kz, edge: false }));
    const cofLbl = new THREE.MeshBasicMaterial({ map: labelTex('COFFEE', '#5a3827', '#ffe7bd', 256, 72, 40), toneMapped: false });
    store.add(plane(0.172, 0.048, cofLbl, { x: kx, y: counterTop + 0.155, z: kz + 0.17 }));

    // ---- hot snack showcase ----
    const hx = 1.02, hz = -1.86, hw3 = 0.42, hh = 0.36, hd = 0.24;
    const caseBase = counterTop + 0.02;
    store.add(box(hw3, 0.045, hd, darkFrame, { x: hx, y: caseBase, z: hz }));
    store.add(box(hw3, 0.04, hd, orangeMat, { x: hx, y: caseBase + hh, z: hz }));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      store.add(box(0.022, hh, 0.022, darkFrame, { x: hx + sx * (hw3 / 2 - 0.015), y: caseBase + hh / 2, z: hz + sz * (hd / 2 - 0.015), edge: false }));
    }
    const hsGlass = new THREE.MeshBasicMaterial({ color: 0xffe8c0, transparent: true, opacity: 0.15, depthWrite: false, side: THREE.DoubleSide });
    store.add(plane(hw3 - 0.04, hh - 0.06, hsGlass, { x: hx, y: caseBase + hh / 2, z: hz + hd / 2 }));
    store.add(plane(hw3 - 0.04, hh - 0.06, hsGlass, { x: hx, y: caseBase + hh / 2, z: hz - hd / 2 }));
    store.add(plane(hd - 0.03, hh - 0.06, hsGlass, { x: hx - hw3 / 2, y: caseBase + hh / 2, z: hz, ry: Math.PI / 2 }));
    store.add(plane(hd - 0.03, hh - 0.06, hsGlass, { x: hx + hw3 / 2, y: caseBase + hh / 2, z: hz, ry: Math.PI / 2 }));
    store.add(box(hw3 - 0.06, 0.02, hd - 0.06, basic(0xfff1cc, { toneMapped: false }), { x: hx, y: caseBase + hh - 0.035, z: hz, edge: false, cast: false }));
    store.add(box(hw3 - 0.07, 0.02, hd - 0.06, toon(0xd6c6a6), { x: hx, y: caseBase + 0.12, z: hz, edge: false, cast: false }));
    const bunMat = toon(0xd18a45, { emissive: 0x7c4a21, emissiveIntensity: 0.42 });
    const bunTop = toon(0xe7ab63, { emissive: 0x8a5c2f, emissiveIntensity: 0.42 });
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 3; i++) {
        const bx2 = hx - 0.12 + i * 0.12, by = caseBase + (row === 0 ? 0.18 : 0.066), bz = hz + (row === 0 ? 0.02 : 0.01);
        const bun = sphere(0.05, bunMat, { x: bx2, y: by, z: bz, hull: 1.08, seg: 10, rings: 8, cast: false });
        bun.scale.set(1.05, 0.68, 0.92); store.add(bun);
        const top = sphere(0.035, bunTop, { x: bx2, y: by + 0.02, z: bz, seg: 8, rings: 6, cast: false });
        top.scale.set(1.05, 0.45, 0.9); store.add(top);
      }
    }
    const hsLbl = new THREE.MeshBasicMaterial({ map: labelTex('HOT SNACK', '#c65a37', '#fff1d5', 512, 96, 50), toneMapped: false });
    store.add(plane(hw3 - 0.06, 0.075, hsLbl, { x: hx, y: caseBase + hh + 0.04, z: hz + hd / 2 + 0.001 }));
    // a small yellow price card
    store.add(plane(0.07, 0.045, basic(0xffe083, { toneMapped: false }), { x: hx - 0.245, y: caseBase + hh - 0.055, z: hz + hd / 2 + 0.01 }));

    // under-counter bag stack
    store.add(box(0.22, 0.15, 0.18, toon(0xf1e8d5), { x: 0.62, y: F + 0.85, z: -0.95, edge: false }));
  }

  /* ------------------------------------------------------------------ */
  /* Interior: hanging category signs                                    */
  /* ------------------------------------------------------------------ */
  const signRod = toon(0x2a404c);
  function hangSign(tex, w, x, y, z) {
    const h = 0.27;
    store.add(box(w, h, 0.055, frameMat, { x, y, z }));
    const m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    store.add(plane(w - 0.04, h - 0.04, m, { x, y, z: z + 0.031 }));
    // back face plain
    store.add(plane(w - 0.04, h - 0.04, toon(0xe9dbbe), { x, y, z: z - 0.031, ry: Math.PI }));
    for (const sx of [-1, 1]) {
      tubeBetween([x + sx * (w / 2 - 0.1), y + h / 2, z], [x + sx * (w / 2 - 0.16), CEIL - 0.02, z], 0.012, signRod, { parent: store, seg: 6, cast: false });
    }
  }
  hangSign(categoryTexture('おにぎり・お弁当', 'RICE BALLS & BENTO', '#fff2d8', '#7a4527', '#ef8d4a'), 1.3, -3.43, 2.31, -1.62);
  hangSign(categoryTexture('お菓子', 'SNACKS & SWEETS', '#fff0df', '#773a47', '#ed7b8c'), 1.12, -1.98, 2.34, -2.2);
  hangSign(categoryTexture('ドリンク', 'COLD DRINKS', '#e7f7fb', '#185b76', '#4cb5cf'), 1.35, -2.35, 2.3, -4.75);
  hangSign(categoryTexture('レジ', 'CHECKOUT / HOT SNACK', '#fff3dd', '#7b4426', '#f08a4d'), 1.22, 0.98, 2.31, -1.02);

  /* ------------------------------------------------------------------ */
  /* Interior: floor guide + posters on the windows                      */
  /* ------------------------------------------------------------------ */
  {
    const gm = new THREE.MeshBasicMaterial({ map: floorGuideTexture(), transparent: true, alphaTest: 0.05, depthWrite: false, toneMapped: false });
    const g = plane(1.45, 0.72, gm, { x: 0.05, y: F + 0.011, z: 0.08, rx: -Math.PI / 2 });
    g.renderOrder = 3; store.add(g);
    // queue line near counter
    const ql = plane(0.9, 0.075, basic(0xe7b951, { toneMapped: false }), { x: 0.95, y: F + 0.012, z: -0.92, rx: -Math.PI / 2 });
    ql.renderOrder = 3; store.add(ql);
  }
  // A stack of pastel shopping baskets by the window (classic konbini colour accent)
  {
    const bx = -2.12, bz = 0.56;
    for (let k = 0; k < 5; k++) {
      const y0 = F + 0.03 + k * 0.072;
      const cA = k % 2 === 0 ? 0x2f828c : 0x3a98a2;
      stock.addBox(bx, y0, bz, 0.44, 0.03, 0.32, cA, 0, 0.30);
      stock.addBox(bx, y0 + 0.09, bz + 0.15, 0.44, 0.16, 0.028, cA, 0, 0.30);
      stock.addBox(bx, y0 + 0.09, bz - 0.15, 0.44, 0.16, 0.028, cA, 0, 0.30);
      stock.addBox(bx - 0.21, y0 + 0.09, bz, 0.028, 0.16, 0.32, cA, 0, 0.30);
      stock.addBox(bx + 0.21, y0 + 0.09, bz, 0.028, 0.16, 0.32, cA, 0, 0.30);
      stock.addBox(bx, y0 + 0.18, bz + 0.165, 0.16, 0.035, 0.04, 0xf08b4d, 0, 0.34);
      stock.addBox(bx, y0 + 0.18, bz - 0.165, 0.16, 0.035, 0.04, 0xf08b4d, 0, 0.34);
    }
  }
  // OPEN neon sign
  const openMat = new THREE.MeshBasicMaterial({ map: openSignTexture(), toneMapped: false });
  store.add(plane(0.66, 0.335, openMat, { x: -3.8, y: 2.15, z: ST.z1 - 0.14 }));
  addGlow(store, -3.8, 2.15, ST.z1 - 0.11, [1.55, 0.95], 0xff7fb5, 0.22);
  addGlow(store, -3.8, 2.15, ST.z1 - 0.11, [1.8, 1.15], 0x68e5f0, 0.12);
  refs.flickerMats.open = openMat;

  // window posters (inside the glass)
  const posterDefs = [
    ['onigiri', 0.42, 0.59, -2.7, 2.1, ST.z1 - 0.142, 0],
    ['rainy', 0.44, 0.61, -1.5, 2.09, ST.z1 - 0.142, 0],
    ['coffee', 0.4, 0.57, -0.98, 2.12, ST.z1 - 0.142, 0],
    ['ice', 0.42, 0.58, ST.x1 - 0.145, 2.1, -3.7, 1],
    ['sweets', 0.42, 0.59, ST.x1 - 0.145, 2.09, -2.1, 1],
    ['karaage', 0.4, 0.57, ST.x1 - 0.145, 2.11, -0.3, 1],
  ];
  for (const [kind, w, h, x, y, z, side] of posterDefs) {
    const p = makePoster(posterTexture(kind), w, h, x, y, z, side ? Math.PI / 2 : 0);
    store.add(p);
  }
  // small "24H" sticker on the glass door header area? a green stripe on the header
  store.add(box(0.36, 0.055, 0.02, basic(0x8be6a8, { toneMapped: false }), { x: DOOR.cx, y: 2.53, z: ST.z1 + 0.012, edge: false, cast: false }));

  /* ------------------------------------------------------------------ */
  /* Steam sprites (oden + coffee)                                       */
  /* ------------------------------------------------------------------ */
  {
    const steamMatBase = () => new THREE.SpriteMaterial({
      map: glowTexture(), color: 0xfff4e2, transparent: true, opacity: 0.0,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Sprite(steamMatBase());
      s.position.set(0.93 + (i - 1.5) * 0.035, 1.36, -1.45 + (i % 2) * 0.03);
      s.scale.set(0.18, 0.18, 1); s.renderOrder = 14;
      store.add(s);
      refs.steam.push({ sprite: s, x: s.position.x, y: 1.34, z: s.position.z, phase: i * 0.23, speed: 0.22, rise: 0.48, amp: 0.07, size: 0.26 });
    }
    for (let i = 0; i < 2; i++) {
      const s = new THREE.Sprite(steamMatBase());
      s.position.set(1.24, 1.42, -1.5);
      s.scale.set(0.12, 0.12, 1); s.renderOrder = 14;
      store.add(s);
      refs.steam.push({ sprite: s, x: 1.24, y: 1.40, z: -1.5, phase: 0.4 + i * 0.45, speed: 0.3, rise: 0.34, amp: 0.03, size: 0.16 });
    }
  }
  /* ------------------------------------------------------------------ */
  /* Animation                                                           */
  /* ------------------------------------------------------------------ */
  const smooth = (x) => x * x * (3 - 2 * x);
  function doorAmount(t) {
    const cyc = ((t % 12) + 12) % 12;
    const start = 4.1;
    if (cyc < start) return 0;
    const d = cyc - start;
    if (d < 0.7) return smooth(d / 0.7);
    if (d < 2.7) return 1;
    if (d < 3.45) return 1 - smooth((d - 2.7) / 0.75);
    return 0;
  }
  function flickerValue(t, seed, dipStart = 7.6, dipLen = 0.55) {
    let v = 0.975 + 0.012 * Math.sin(t * 17.0 + seed) + 0.008 * Math.sin(t * 3.1 + seed * 2.0);
    const cyc = ((t + seed * 1.7) % 9.6);
    if (cyc > dipStart && cyc < dipStart + dipLen) {
      const s = Math.sin((t * 71.0 + seed * 3.0));
      v *= s > -0.1 ? 1.0 : 0.62;
    }
    return v;
  }
  refs.anim = (t) => {
    const open = doorAmount(t);
    const tr = refs.door.travel;
    doorLeft.position.x = refs.door.leftClosedX - tr * open;
    doorRight.position.x = refs.door.rightClosedX + tr * open;
    refs.door.spillMat.opacity = 0.045 + 0.42 * open;
    // sensor LED blinks faster while open, calm green otherwise
    const blink = open > 0.02 ? (0.7 + 0.3 * Math.sin(t * 12)) : (0.62 + 0.18 * Math.sin(t * 2.0));
    ledMat.color.setRGB(0.42 * blink, 1.0 * blink, 0.58 * blink);

    const fOpen = flickerValue(t, 0.7, 7.7, 0.55);
    openMat.color.setScalar(Math.min(1.0, fOpen) * 0.98);
    const fSide = flickerValue(t * 0.73 + 3.0, 2.4, 8.2, 0.35);
    signSideMat.color.setScalar(0.84 + 0.15 * fSide);
    signFrontMat.color.setScalar(0.975 + 0.018 * Math.sin(t * 1.7 + 0.3));

    for (const s of refs.steam) {
      const u = ((t * s.speed + s.phase) % 1 + 1) % 1;
      s.sprite.position.set(
        s.x + Math.sin(t * 0.8 + s.phase * 9.0) * s.amp * u,
        s.y + u * s.rise,
        s.z + Math.cos(t * 0.6 + s.phase * 6.0) * s.amp * 0.5 * u,
      );
      const size = s.size * (0.55 + 1.25 * u);
      s.sprite.scale.set(size * 0.75, size, 1);
      s.sprite.material.opacity = Math.sin(Math.min(1, u) * Math.PI) * 0.2 * (1 - u * 0.35);
    }
  };

  return refs;
}

// Small helper kept outside because it is shared by counter + vents
let _skyBlue = null;
function skyBlueMatCache() {
  if (!_skyBlue) _skyBlue = toon(0x8fd3dd, { emissive: 0x3f7f88, emissiveIntensity: 0.3 });
  return _skyBlue;
}
