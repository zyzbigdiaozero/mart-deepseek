import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import {
  toon, basic, mesh, box, plane, cyl, sphere, torus, tubeBetween,
  canvasTexture, text, rr, addGlow, repeatTexture, addEdges,
} from './materials.js';
import {
  pavingTexture, asphaltTexture, tactileTexture, roadTextTexture, parkingPTexture,
  parkingNumTexture, arrowTexture, doorMatTexture, pedestalPlaqueTexture,
} from './textures.js';
import {
  buildVendingMachine, buildRecycleBin, buildBike, buildUmbrellaStand, buildPottedPlant,
  buildUtilityPole, addWire, buildTrafficMirror, roundSignTexture, buildSignPlate, buildAddressPlate,
} from './props.js';
import { buildAlleyAndYard } from './neighbor.js';
import { HALF, WALK_Y, CORNER, STORE, PUDDLES } from './layout.js';

/* ================================================================== */
/* Ground, base, wet street                                            */
/* ================================================================== */
export function buildGround(scene) {
  const g = new THREE.Group();
  g.name = 'ground';
  scene.add(g);

  // mirror-like wet asphalt (one planar reflection for the whole diorama top)
  const mirror = new Reflector(new THREE.PlaneGeometry(18, 18), {
    clipBias: 0.003,
    textureWidth: 1024,
    textureHeight: 1024,
    color: 0x8293ac,
    multisample: 2,
  });
  mirror.rotation.x = -Math.PI / 2;
  mirror.position.y = 0.002;
  mirror.castShadow = false; mirror.receiveShadow = false;
  g.add(mirror);

  // dark blue asphalt wash over the mirror, with grain
  const asTex = asphaltTexture();
  asTex.wrapS = asTex.wrapT = THREE.RepeatWrapping;
  asTex.repeat.set(5, 5);
  // Puddle mask: black blobs remove the asphalt wash, exposing a clearer mirror surface.
  const pmCanvas = document.createElement('canvas');
  pmCanvas.width = 1024; pmCanvas.height = 1024;
  const pg = pmCanvas.getContext('2d');
  pg.fillStyle = '#ffffff'; pg.fillRect(0, 0, 1024, 1024);
  pg.filter = 'blur(8px)';
  pg.fillStyle = '#000000';
  const w2p = (v) => (v + HALF) / (HALF * 2) * 1024;
  for (const [px, pz, sx, sz, rot] of PUDDLES) {
    if (!(px > CORNER.x || pz > CORNER.z)) continue; // mask only matters on road
    pg.save();
    pg.translate(w2p(px), w2p(pz));
    pg.rotate(rot);
    pg.beginPath();
    pg.ellipse(0, 0, sx / 18 * 1024 * 1.05, sz / 18 * 1024 * 1.05, 0, 0, Math.PI * 2);
    pg.fill();
    pg.restore();
  }
  pg.filter = 'none';
  const puddleMaskTex = new THREE.CanvasTexture(pmCanvas);
  puddleMaskTex.colorSpace = THREE.NoColorSpace;
  puddleMaskTex.needsUpdate = true;
  const washMat = new THREE.MeshBasicMaterial({ map: asTex, alphaMap: puddleMaskTex, transparent: true, opacity: 0.56, depthWrite: false });
  const wash = plane(18, 18, washMat, { y: 0.006, rx: -Math.PI / 2 });
  wash.renderOrder = 1; wash.receiveShadow = false;
  g.add(wash);

  // collectible base: cut-away top slab, brass band, lacquered plinth
  const slabMat = toon(0x3c4a60);
  const brassMat = toon(0xc2a169, { emissive: 0x49351c, emissiveIntensity: 0.35 });
  const plinthMat = toon(0x182336, { emissive: 0x070b14, emissiveIntensity: 0.25 });
  g.add(box(18.06, 0.22, 18.06, slabMat, { y: -0.11, edgeOpacity: 0.55 }));
  g.add(box(18.16, 0.055, 18.16, brassMat, { y: -0.2525, edgeOpacity: 0.4 }));
  g.add(box(18.6, 0.56, 18.6, plinthMat, { y: -0.56, edgeOpacity: 0.5 }));
  g.add(box(18.42, 0.045, 18.42, toon(0x26354e), { y: -0.845, edgeOpacity: 0.4 }));
  // dark inner foot for a layered silhouette
  g.add(box(17.8, 0.08, 17.8, toon(0x0f1828), { y: -0.9, edgeOpacity: 0.4 }));
  // brass corner studs
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(cyl(0.07, 0.07, 0.05, brassMat, { x: sx * 9.14, y: -0.26, z: sz * 9.14, rx: Math.PI / 2, seg: 12, edge: false, cast: false }));
  }
  // engraved plaques
  const plaqueMat = new THREE.MeshBasicMaterial({ map: pedestalPlaqueTexture(), toneMapped: true });
  g.add(plane(4.4, 0.688, plaqueMat, { x: 0, y: -0.56, z: 9.311 }));
  g.add(plane(3.6, 0.563, plaqueMat, { x: 9.311, y: -0.56, z: -2.0, ry: Math.PI / 2 }));
  g.add(box(4.65, 0.47, 0.022, toon(0x0f1a2b), { x: 0, y: -0.56, z: 9.296 }));
  g.add(box(0.022, 0.42, 3.85, toon(0x0f1a2b), { x: 9.296, y: -0.56, z: -2.0 }));

  // raised sidewalk (rounded street corner)
  const r = CORNER.r;
  const shape = new THREE.Shape();
  shape.moveTo(-HALF, HALF);
  shape.lineTo(CORNER.x, HALF);
  shape.lineTo(CORNER.x, -CORNER.z + r);
  shape.quadraticCurveTo(CORNER.x, -CORNER.z, CORNER.x - r, -CORNER.z);
  shape.lineTo(-HALF, -CORNER.z);
  shape.closePath();
  const sideGeo = new THREE.ExtrudeGeometry(shape, { depth: WALK_Y, bevelEnabled: false, curveSegments: 20 });
  sideGeo.rotateX(-Math.PI / 2);
  const pavingTex = pavingTexture();
  pavingTex.wrapS = pavingTex.wrapT = THREE.RepeatWrapping;
  pavingTex.repeat.set(0.5, 0.5);
  const topMat = toon(0xffffff, { map: pavingTex });
  const curbMat = toon(0x94a5ba);
  const walk = new THREE.Mesh(sideGeo, [topMat, curbMat]);
  walk.receiveShadow = true; walk.castShadow = false;
  g.add(walk);
  // subtle edge lines on sidewalk perimeter
  const perimeter = [
    [-HALF, -HALF], [CORNER.x, -HALF], [CORNER.x, 1.5],
  ];
  // curb highlight line along the two curb edges + rounded corner
  const curvePts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI * 0.5;
    curvePts.push(new THREE.Vector3(CORNER.x - r + Math.cos(a) * r, WALK_Y + 0.004, CORNER.z - r + Math.sin(a) * r));
  }
  const lineMat = new THREE.LineBasicMaterial({ color: 0xe3edf7, transparent: true, opacity: 0.35 });
  // front edge
  const fl = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-HALF, WALK_Y + 0.004, CORNER.z), curvePts[0]]);
  g.add(new THREE.Line(fl, lineMat));
  const rl = new THREE.BufferGeometry().setFromPoints([curvePts[10], new THREE.Vector3(CORNER.x, WALK_Y + 0.004, -HALF)]);
  g.add(new THREE.Line(rl, lineMat));
  const cl = new THREE.BufferGeometry().setFromPoints(curvePts);
  g.add(new THREE.Line(cl, lineMat));

  // tactile paving at the corner
  const tac = tactileTexture();
  const tacF = repeatTexture(tac, 5, 1);
  const tacR = repeatTexture(tac, 1, 5);
  const tf = plane(1.6, 0.32, toon(0xffffff, { map: tacF }), { x: 1.93, y: WALK_Y + 0.007, z: 2.68, rx: -Math.PI / 2 });
  tf.receiveShadow = true; g.add(tf);
  const tr = plane(0.32, 1.6, toon(0xffffff, { map: tacR }), { x: 2.68, y: WALK_Y + 0.007, z: 1.93, rx: -Math.PI / 2 });
  tr.receiveShadow = true; g.add(tr);

  // far-side narrow sidewalk strip (right edge)
  const farCurb = toon(0x7e8ea5);
  g.add(box(0.62, 0.12, 11.8, farCurb, { x: 8.69, y: 0.06, z: -3.1 }));
  const farTex = repeatTexture(pavingTex, 0.336, 6.0);
  const farTop = plane(0.62, 11.8, toon(0xffffff, { map: farTex }), { x: 8.69, y: 0.123, z: -3.1, rx: -Math.PI / 2 });
  farTop.receiveShadow = true; g.add(farTop);
  g.add(box(0.045, 0.13, 11.8, toon(0x9eafc4), { x: 8.38, y: 0.065, z: -3.1, edge: false }));

  // ------------------------- road paint -------------------------
  const white = new THREE.MeshBasicMaterial({ color: 0xdbe6f3, transparent: true, opacity: 0.82, depthWrite: false, toneMapped: false });
  const whiteSoft = new THREE.MeshBasicMaterial({ color: 0xdbe6f3, transparent: true, opacity: 0.68, depthWrite: false, toneMapped: false });
  const yellowPaint = new THREE.MeshBasicMaterial({ color: 0xe7bb53, transparent: true, opacity: 0.78, depthWrite: false, toneMapped: false });
  function markM(w, d, x, z, mat = white, rot = 0, y = 0.014) {
    const m = plane(w, d, mat, { x, y, z, rx: -Math.PI / 2, rz: rot });
    m.renderOrder = 3; g.add(m); return m;
  }
  // zebra crossing over front road (near the corner)
  for (let k = 0; k < 6; k++) markM(1.48, 0.44, 1.95, 3.42 + k * 0.85);
  // zebra crossing over right road
  for (let k = 0; k < 6; k++) markM(0.44, 1.48, 3.42 + k * 0.85, 1.98);
  // centre dashed lines
  for (let x = -8.5; x < -0.7; x += 1.8) markM(1.0, 0.11, x, 6.35, whiteSoft);
  for (let z = -8.5; z < -0.5; z += 1.8) markM(0.11, 1.0, 6.25, z, whiteSoft);
  // stop lines
  markM(0.17, 2.9, 0.62, 4.75, white);
  markM(1.92, 0.16, 7.28, 0.58, white);
  // painted "止まれ"
  const stopMatF = new THREE.MeshBasicMaterial({ map: roadTextTexture('止まれ'), transparent: true, depthWrite: false, toneMapped: false });
  markM(2.3, 0.76, -0.45, 4.78, stopMatF, -Math.PI / 2, 0.016);
  markM(2.05, 0.68, 7.28, -0.22, stopMatF, Math.PI, 0.016);
  // lane arrows
  const arrowMat = new THREE.MeshBasicMaterial({ map: arrowTexture(), transparent: true, depthWrite: false, opacity: 0.8, toneMapped: false });
  markM(0.55, 1.1, -2.1, 4.76, arrowMat, -Math.PI / 2, 0.016);
  markM(0.55, 1.05, 7.28, -2.65, arrowMat, Math.PI, 0.016);
  // parking bays (front-left, parallel to curb)
  const bayZ = 4.95;
  for (const lx of [-8.7, -6.25, -3.8]) markM(0.075, 1.85, lx, 4.03, whiteSoft);
  markM(4.98, 0.075, -6.25, bayZ, whiteSoft);
  // P and bay number
  const pMat = new THREE.MeshBasicMaterial({ map: parkingPTexture(), transparent: true, depthWrite: false, toneMapped: false });
  markM(0.95, 0.95, -7.5, 4.25, pMat, 0, 0.016);
  const nMat = new THREE.MeshBasicMaterial({ map: parkingNumTexture(2), transparent: true, depthWrite: false, toneMapped: false });
  markM(0.62, 0.62, -5.03, 4.25, nMat, 0, 0.016);
  // wheel stops
  for (const wx of [-7.5, -5.03]) {
    g.add(box(0.9, 0.09, 0.17, toon(0xaab6c5), { x: wx, y: 0.045, z: 4.76 }));
    g.add(box(0.3, 0.02, 0.175, basic(0xf2c14e, { toneMapped: false }), { x: wx, y: 0.095, z: 4.76, edge: false }));
  }

  // gutter strips + grates
  const gutterMat = toon(0x8a97a8);
  g.add(box(10.25, 0.05, 0.27, gutterMat, { x: -3.875, y: 0.025, z: 3.06, edge: false }));
  g.add(box(0.27, 0.05, 10.25, gutterMat, { x: 3.06, y: 0.025, z: -3.875, edge: false }));
  const grateTex = canvasTexture(256, 128, (cg, W, H) => {
    cg.fillStyle = '#4e5c6d'; cg.fillRect(0, 0, W, H);
    cg.strokeStyle = '#9aabbb'; cg.lineWidth = 8; cg.strokeRect(5, 5, W - 10, H - 10);
    cg.fillStyle = '#1a2431';
    for (let i = 0; i < 11; i++) rr(cg, 20 + i * 20.5, 22, 10, H - 44, 4), cg.fill();
  });
  const grateMat = new THREE.MeshBasicMaterial({ map: grateTex, transparent: true, toneMapped: true });
  const grateGeoW = new THREE.PlaneGeometry(0.48, 0.23);
  for (const gx of [-7.6, -5.3, -3.0, -0.75]) {
    const gm = new THREE.Mesh(grateGeoW, grateMat);
    gm.rotation.x = -Math.PI / 2; gm.position.set(gx, 0.053, 3.06); gm.renderOrder = 2; g.add(gm);
  }
  for (const gz of [-7.6, -5.3, -3.0, -0.75]) {
    const gm = new THREE.Mesh(grateGeoW, grateMat);
    gm.rotation.x = -Math.PI / 2; gm.rotation.z = Math.PI / 2; gm.position.set(3.06, 0.053, gz); gm.renderOrder = 2; g.add(gm);
  }

  // guard rails
  const railMat = toon(0xe3eaea, { emissive: 0x5e6666, emissiveIntensity: 0.22 });
  const reflectorMat = basic(0xffb640, { toneMapped: false });
  // axis: 'x' => rail runs along x at fixed z; 'z' => rail runs along z at fixed x
  function guardRail(points, axis, fixed) {
    const pos = (p, y) => (axis === 'x' ? { x: p, y, z: fixed } : { x: fixed, y, z: p });
    for (const p of points) {
      g.add(cyl(0.036, 0.04, 0.86, railMat, { ...pos(p, WALK_Y + 0.43), hull: 1.14, seg: 10 }));
      g.add(cyl(0.041, 0.041, 0.075, reflectorMat, { ...pos(p, WALK_Y + 0.62), seg: 10, edge: false, cast: false }));
      g.add(sphere(0.045, railMat, { ...pos(p, WALK_Y + 0.88), seg: 10, rings: 7, hull: 1.08 }));
    }
    for (const yy of [0.52, 0.82]) {
      const a = axis === 'x' ? [points[0], WALK_Y + yy, fixed] : [fixed, WALK_Y + yy, points[0]];
      const b = axis === 'x' ? [points[points.length - 1], WALK_Y + yy, fixed] : [fixed, WALK_Y + yy, points[points.length - 1]];
      tubeBetween(a, b, 0.029, railMat, { parent: g, hull: 1.24, seg: 10 });
    }
  }
  guardRail([-3.55, -2.18, -0.82, 0.55], 'x', 2.585);
  guardRail([-4.65, -3.23, -1.81, -0.42], 'z', 2.565);

  // door mat in front of the entrance
  g.add(box(1.32, 0.014, 0.71, toon(0x35443f), { x: 0.39, y: WALK_Y + 0.007, z: 1.38, edge: false, cast: false }));
  const matTex = doorMatTexture();
  const dm = plane(1.26, 0.66, toon(0xffffff, { map: matTex, emissive: 0x2d332d, emissiveIntensity: 0.15 }), { x: 0.39, y: WALK_Y + 0.017, z: 1.38, rx: -Math.PI / 2 });
  dm.receiveShadow = true; g.add(dm);

  // soft dark contact shadow strips along building bases (anchors objects without hard AO)
  const aoMat = new THREE.MeshBasicMaterial({ color: 0x0a111e, transparent: true, opacity: 0.28, depthWrite: false });
  const ao1 = plane(STORE.x1 - STORE.x0 + 0.4, 0.34, aoMat, { x: (STORE.x1 + STORE.x0) / 2, y: WALK_Y + 0.008, z: STORE.z1 + 0.14, rx: -Math.PI / 2 });
  ao1.renderOrder = 2; g.add(ao1);
  const ao2 = plane(0.34, STORE.z1 - STORE.z0 + 0.4, aoMat, { x: STORE.x1 + 0.14, y: WALK_Y + 0.008, z: (STORE.z1 + STORE.z0) / 2, rx: -Math.PI / 2 });
  ao2.renderOrder = 2; g.add(ao2);

  return { group: g, mirror, washMat };
}

/* ================================================================== */
/* Street furniture                                                    */
/* ================================================================== */
export function buildStreetFurniture(scene) {
  const g = new THREE.Group();
  g.name = 'street-furniture';
  scene.add(g);
  const refs = {};

  // vending machine + recycling bin + potted plants (in front of the old shop)
  refs.vending = buildVendingMachine(g, -8.16, 1.4, 0);
  buildRecycleBin(g, -7.43, 1.4, 0);
  buildPottedPlant(g, -6.92, 1.3, 0.95, 0);
  buildPottedPlant(g, -6.12, 1.32, 0.82, 1);

  // bicycle + umbrella stand
  refs.bike = buildBike(g, 2.12, 0.95, 0.16);
  buildUmbrellaStand(g, 1.39, 1.33, 0.08);

  // ---- main utility pole with street lamp + mirror + address plate ----
  const poleMain = buildUtilityPole(g, 2.35, 2.22, { height: 5.8, transformer: true, box: true });
  refs.poleMain = poleMain;
  // lamp arm
  const armMat = toon(0x3a4d60);
  const armPts = [
    [2.35, 4.52, 2.22], [2.42, 4.93, 2.27], [2.63, 5.22, 2.47], [2.95, 5.33, 2.76], [3.33, 5.28, 3.02], [3.64, 5.11, 3.2],
  ];
  for (let i = 0; i < armPts.length - 1; i++) {
    tubeBetween(armPts[i], armPts[i + 1], 0.042, armMat, { parent: g, hull: 1.16, seg: 10 });
  }
  const lampPos = new THREE.Vector3(3.66, 5.02, 3.23);
  const lampG = new THREE.Group();
  lampG.position.set(3.68, 5.1, 3.25);
  lampG.rotation.y = 0.84; lampG.rotation.x = -0.14;
  g.add(lampG);
  lampG.add(box(0.23, 0.095, 0.54, toon(0x35495c), { z: 0 }));
  lampG.add(box(0.2, 0.055, 0.42, toon(0x4f6478), { y: 0.07, z: -0.02 }));
  lampG.add(box(0.14, 0.022, 0.36, basic(0xf0f8ff, { toneMapped: false }), { y: -0.058, z: 0.02, edge: false, cast: false }));
  addGlow(g, lampPos.x, lampPos.y, lampPos.z, [3.3, 3.3], 0xcfe6ff, 0.45);
  addGlow(g, lampPos.x, lampPos.y, lampPos.z, [7.0, 7.0], 0x9fc8ff, 0.12);
  refs.lampPos = lampPos;

  // volumetric light shaft (subtle)
  const shaftH = 4.72;
  const shaftGeo = new THREE.ConeGeometry(1.55, shaftH, 36, 1, true);
  const shaftMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color(0xbfdbff) }, uOpacity: { value: 0.05 } },
    vertexShader: /* glsl */`
      varying vec3 vPos; varying vec2 vUv;
      void main(){ vPos = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vPos; varying vec2 vUv;
      uniform vec3 uColor; uniform float uOpacity;
      void main(){
        float h = clamp((vPos.y + ${shaftH.toFixed(2)} * 0.5) / ${shaftH.toFixed(2)}, 0.0, 1.0);
        float a = pow(h, 1.7) * uOpacity;
        // faint rain-streaked striations
        a *= 0.82 + 0.18 * sin(vUv.x * 90.0 + vPos.y * 3.0);
        gl_FragColor = vec4(uColor, a);
      }
    `,
  });
  const shaft = new THREE.Mesh(shaftGeo, shaftMat);
  shaft.position.set(lampPos.x, lampPos.y - shaftH / 2 + 0.02, lampPos.z);
  shaft.renderOrder = 9; shaft.castShadow = false; shaft.receiveShadow = false;
  g.add(shaft);
  refs.shaft = shaft;

  // mirror, address plate on the main pole
  buildTrafficMirror(g, 2.32, 2.37, 2.42, 0.34);
  buildAddressPlate(g, 2.35, 2.98, 2.385, 0);
  // small "24H" plate / yellow plate
  const yMat = new THREE.MeshBasicMaterial({ map: canvasTexture(256, 96, (cg, W, H) => {
    cg.fillStyle = '#f2c24d'; cg.fillRect(0, 0, W, H);
    cg.strokeStyle = '#272a2f'; cg.lineWidth = 6; cg.strokeRect(4, 4, W - 8, H - 8);
    text(cg, '24H  駐車場', W / 2, H / 2 + 2, { size: 34, weight: 800, color: '#24272c', align: 'center', spacing: 1 });
  }), toneMapped: false });
  g.add(plane(0.58, 0.22, yMat, { x: 2.35, y: 1.92, z: 2.39 }));

  // ---- left pole ----
  const poleLeft = buildUtilityPole(g, -7.85, 2.45, { height: 5.5, box: true });
  // crossing sign + parking sign on the left pole
  buildSignPlate(g, roundSignTexture('crossing'), -7.85, 3.0, 2.625, 0.46, 0.46, 0);
  buildSignPlate(g, roundSignTexture('parking'), -7.85, 2.34, 2.625, 0.38, 0.38, 0);
  // ---- far pole on the far-side strip ----
  const poleFar = buildUtilityPole(g, 8.69, -3.5, { height: 5.4, groundY: 0.12 });

  // wires
  const A = poleMain.anchors, L = poleLeft.anchors, F = poleFar.anchors;
  const sagsA = [0.55, 0.64, 0.55, 0.7, 0.82, 0.7];
  for (let i = 0; i < 6; i++) addWire(g, A[i], L[i], sagsA[i], 0.0125);
  const sagsB = [0.82, 0.95, 0.82, 0.98, 1.1, 0.98];
  for (let i = 0; i < 6; i++) addWire(g, A[i], F[i], sagsB[i], 0.0125);
  // service drop to the roof
  addWire(g, A[4], [1.62, STORE.roof + 0.42, 0.55], 0.3, 0.013);
  addWire(g, A[5], [1.5, STORE.roof + 0.36, 0.1], 0.36, 0.011);

  // traffic signal far down the side street (right edge, back of the base)
  const sig = new THREE.Group(); g.add(sig);
  const sigZ = -7.15;
  const sigPole = new THREE.Vector3(8.64, 0.122, sigZ);
  sig.add(cyl(0.07, 0.095, 4.2, toon(0x7e8d9f), { x: sigPole.x, y: sigPole.y + 2.1, z: sigPole.z, hull: 1.1, seg: 12 }));
  sig.add(cyl(0.11, 0.11, 0.4, toon(0x2e3b49), { x: sigPole.x, y: sigPole.y + 0.2, z: sigPole.z, seg: 12 }));
  for (let i = 0; i < 3; i++) {
    sig.add(cyl(0.105, 0.105, 0.12, toon(0xdfe8e6), { x: sigPole.x - 0.02, y: sigPole.y + 0.45 + i * 0.16, z: sigPole.z, seg: 12, edge: false }));
  }
  // arm to the signal head
  tubeBetween([sigPole.x, 4.34, sigPole.z], [7.25, 4.5, sigPole.z], 0.05, toon(0x4e5e70), { parent: sig, hull: 1.15, seg: 10 });
  tubeBetween([7.25, 4.5, sigPole.z], [6.12, 4.55, sigPole.z], 0.045, toon(0x4e5e70), { parent: sig, hull: 1.15, seg: 10 });
  const headY = 4.2, headZ = sigZ;
  sig.add(box(1.25, 0.41, 0.25, toon(0x24323f), { x: 6.86, y: headY, z: headZ }));
  sig.add(box(1.33, 0.05, 0.31, toon(0x314453), { x: 6.86, y: headY + 0.23, z: headZ + 0.01 }));
  for (const hx of [6.4, 7.32]) sig.add(box(0.045, 0.26, 0.06, toon(0x445669), { x: hx, y: headY + 0.22, z: headZ }));
  const lensColors = [0x30f0a8, 0xffc34a, 0xff5a62];
  const lensMats = lensColors.map((c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }));
  const lensXs = [6.43, 6.86, 7.29];
  const lensGeo = new THREE.CircleGeometry(0.132, 24);
  for (let i = 0; i < 3; i++) {
    const lm = new THREE.Mesh(lensGeo, lensMats[i]);
    lm.position.set(lensXs[i], headY, headZ + 0.132); sig.add(lm);
    sig.add(torus(0.137, 0.018, toon(0x16212c), { x: lensXs[i], y: headY, z: headZ + 0.14, radialSeg: 6, tubularSeg: 20 }));
    sig.add(box(0.3, 0.035, 0.24, toon(0x1a2835), { x: lensXs[i], y: headY + 0.155, z: headZ + 0.16 }));
  }
  // glow that slides between lenses
  const sgTex = canvasTexture(128, 128, (cg, W, H) => {
    const gr = cg.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2);
    gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.25, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    cg.fillStyle = gr; cg.fillRect(0, 0, W, H);
  });
  const sigGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: sgTex, color: 0x30f0a8, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  sigGlow.position.set(lensXs[0], headY, headZ + 0.24); sigGlow.scale.set(1.35, 1.35, 1); sigGlow.renderOrder = 16;
  sig.add(sigGlow);
  refs.signal = { group: sig, lensMats, lensColors, lensXs, glow: sigGlow, headY, headZ };
  // small signal control box
  sig.add(box(0.24, 0.38, 0.17, toon(0x93a3b3), { x: sigPole.x, y: 1.2, z: sigPole.z + 0.2 }));

  // back area dressing (uses neighbour building for context)
  refs.yard = buildAlleyAndYard(g);

  return refs;
}

/* ================================================================== */
/* Signal + lamp animation                                             */
/* ================================================================== */
export function animateSignal(refs, t) {
  if (!refs.signal) return;
  const s = refs.signal;
  const cyc = ((t % 16) + 16) % 16; // green 6.8s, yellow 2.2s, red 7s
  let state = 0;
  if (cyc < 6.8) state = 0; else if (cyc < 9.0) state = 1; else state = 2;
  const colors = [0x30f0a8, 0xffc34a, 0xff5a62];
  for (let i = 0; i < 3; i++) {
    s.lensMats[i].color.setHex(colors[i]);
    const on = i === state;
    s.lensMats[i].color.multiplyScalar(on ? 1.0 : 0.24);
  }
  s.glow.position.x = s.lensXs[state];
  s.glow.material.color.setHex(colors[state]);
  s.glow.material.opacity = 0.36 + 0.12 * Math.sin(t * 2.2);
  return { index: state, color: colors[state] };
}
