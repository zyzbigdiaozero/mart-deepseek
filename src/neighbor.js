import * as THREE from 'three';
import {
  toon, basic, mesh, box, plane, cyl, sphere, torus, tubeBetween,
  canvasTexture, text, rr, addGlow,
} from './materials.js';
import {
  woodTexture, awningStripes, ribbedShutterTexture, neighborSignTexture,
  verticalTobaccoTexture, alleyTexture, bulletinTexture,
} from './textures.js';
import { STORE, NEIGHBOR, ALLEY, WALK_Y } from './layout.js';
import { buildACUnit } from './props.js';

function shojiTexture() {
  return canvasTexture(128, 160, (g, W, H) => {
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, '#ffe4ad'); grd.addColorStop(1, '#f4b77c');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(72,42,27,.75)'; g.lineWidth = 7;
    for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo((i * W) / 3, 0); g.lineTo((i * W) / 3, H); g.stroke(); }
    for (let j = 1; j < 4; j++) { g.beginPath(); g.moveTo(0, (j * H) / 4); g.lineTo(W, (j * H) / 4); g.stroke(); }
    g.strokeStyle = 'rgba(60,32,20,.9)'; g.lineWidth = 10; g.strokeRect(0, 0, W, H);
  });
}

function lanternTexture() {
  return canvasTexture(512, 256, (g, W, H) => {
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, '#c94f36'); grd.addColorStop(0.25, '#ff9c66'); grd.addColorStop(0.75, '#ff8b56'); grd.addColorStop(1, '#c24932');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(90,25,15,.25)'; g.lineWidth = 3;
    for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(0, i * H / 9); g.lineTo(W, i * H / 9); g.stroke(); }
    g.fillStyle = '#3a1b12';
    for (let k = 0; k < 2; k++) text(g, '酒', 128 + k * 256, H / 2 + 4, { size: 148, weight: 800, color: '#3b1a11', align: 'center' });
  });
}

export function buildNeighbor(scene) {
  const g = new THREE.Group();
  g.name = 'neighbor';
  scene.add(g);

  const N = NEIGHBOR;
  const cx = (N.x0 + N.x1) / 2, cz = (N.z0 + N.z1) / 2;
  const W = N.x1 - N.x0, D = N.z1 - N.z0;
  const wallH = N.top - 0.14;
  const wallMat = toon(0xa09588, { emissive: 0x3a3430, emissiveIntensity: 0.18 });
  const plaster = toon(0xb7ab9c, { emissive: 0x3a332c, emissiveIntensity: 0.16 });
  const woodMat = toon(0x5c4236, { emissive: 0x2a1a12, emissiveIntensity: 0.2 });
  const woodLight = toon(0x7a5944, { emissive: 0x33211a, emissiveIntensity: 0.2 });
  const roofMat = toon(0x2e425c, { emissive: 0x111d2d, emissiveIntensity: 0.25 });
  const tileMat = toon(0x3d5673, { emissive: 0x18283c, emissiveIntensity: 0.22 });
  const darkIron = toon(0x384b5e);

  // building body
  g.add(box(W, wallH, D, wallMat, { x: cx, y: 0.14 + wallH / 2, z: cz }));
  // wood wainscot (front + alley side)
  g.add(box(W + 0.02, 0.72, 0.035, woodMat, { x: cx, y: 0.14 + 0.36, z: N.z1 + 0.012 }));
  g.add(box(0.035, 0.72, D - 0.02, woodMat, { x: N.x1 + 0.012, y: 0.14 + 0.36, z: cz }));
  // plaster belt
  g.add(box(W + 0.025, 0.12, 0.04, woodLight, { x: cx, y: 0.9, z: N.z1 + 0.015 }));
  g.add(box(0.04, 0.12, D, woodLight, { x: N.x1 + 0.015, y: 0.9, z: cz }));
  // timber frame front
  for (const px of [N.x0 + 0.07, N.x1 - 0.07]) {
    g.add(box(0.13, N.top - 0.14, 0.08, woodMat, { x: px, y: 0.14 + wallH / 2, z: N.z1 + 0.025 }));
  }
  g.add(box(W, 0.1, 0.09, woodMat, { x: cx, y: N.top - 0.06, z: N.z1 + 0.025 }));
  g.add(box(W, 0.085, 0.075, woodMat, { x: cx, y: 2.14, z: N.z1 + 0.02 }));
  // alley-side frame posts
  for (const pz of [N.z0 + 0.08, -4.4, -2.95, -1.45, 0.6, N.z1 - 0.06]) {
    g.add(box(0.08, wallH, 0.12, woodMat, { x: N.x1 + 0.025, y: 0.14 + wallH / 2, z: pz }));
  }

  // gables
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-W / 2, 0);
  gableShape.lineTo(W / 2, 0);
  gableShape.lineTo(0, N.ridge - N.top);
  gableShape.closePath();
  const gGeo = new THREE.ShapeGeometry(gableShape);
  const gFront = mesh(gGeo, plaster, { x: cx, y: N.top, z: N.z1 - 0.015, edge: true, edgeOpacity: 0.5 });
  gFront.material = plaster;
  g.add(gFront);
  g.add(mesh(gGeo, plaster, { x: cx, y: N.top, z: N.z0 + 0.015, ry: Math.PI, edge: true, edgeOpacity: 0.5 }));
  // little slatted gable vent
  for (let i = 0; i < 4; i++) {
    g.add(box(0.36, 0.028, 0.04, woodMat, { x: cx, y: N.top + 0.15 + i * 0.085, z: N.z1 + 0.018, edge: false, cast: false }));
  }
  g.add(box(0.44, 0.4, 0.03, woodMat, { x: cx, y: N.top + 0.27, z: N.z1 + 0.005 }));

  // roof slabs
  const halfSpan = 1.7, rise = N.ridge - N.top;
  const slopeLen = Math.sqrt(halfSpan * halfSpan + rise * rise);
  const ang = Math.atan2(rise, halfSpan);
  const roofLen = D + 0.5;
  for (const s of [-1, 1]) {
    const rg = new THREE.Group();
    rg.position.set(cx + s * (halfSpan / 2), N.top + rise / 2, cz);
    rg.rotation.z = -s * ang;
    const slab = box(slopeLen + 0.16, 0.11, roofLen, roofMat, { z: 0 });
    rg.add(slab);
    // tile battens (down-slope ribs)
    for (let z = -roofLen / 2 + 0.25; z <= roofLen / 2 - 0.2; z += 0.38) {
      rg.add(box(slopeLen + 0.1, 0.035, 0.055, tileMat, { y: 0.068, z, edge: false, cast: false }));
    }
    // eave end board
    rg.add(box(slopeLen + 0.14, 0.06, 0.06, woodMat, { y: 0.01, z: roofLen / 2 - 0.01 }));
    g.add(rg);
  }
  // ridge cap
  const ridge = cyl(0.105, 0.105, roofLen + 0.12, roofMat, { x: cx, y: N.ridge + 0.1, z: cz, rx: Math.PI / 2, seg: 12, hull: 1.05 });
  g.add(ridge);
  for (const ez of [cz - roofLen / 2 - 0.07, cz + roofLen / 2 + 0.07]) {
    g.add(cyl(0.14, 0.14, 0.09, toon(0x4d6684), { x: cx, y: N.ridge + 0.1, z: ez, rx: Math.PI / 2, seg: 14 }));
  }
  // roof water tank (small old unused unit)
  g.add(cyl(0.27, 0.27, 0.5, toon(0x6e8091), { x: -8.1, y: 3.6, z: -4.4, seg: 16, hull: 1.05 }));
  g.add(box(0.65, 0.07, 0.65, darkIron, { x: -8.1, y: 3.3, z: -4.4 }));

  // gutters + downspout
  g.add(cyl(0.055, 0.055, roofLen, toon(0x43556c), { x: N.x1 + 0.075, y: N.top - 0.02, z: cz, rx: Math.PI / 2, seg: 10 }));
  // front eave gutter along x
  g.add(cyl(0.05, 0.05, W + 0.42, toon(0x43556c), { x: cx, y: N.top - 0.045, z: N.z1 + 0.2, rz: Math.PI / 2, seg: 10 }));
  g.add(cyl(0.045, 0.045, N.top - 0.14, toon(0x354b61), { x: N.x0 + 0.09, y: 0.14 + (N.top - 0.14) / 2, z: N.z1 + 0.045, hull: 1.1, seg: 10 }));

  // ------------------------- front facade -------------------------
  // step
  g.add(box(1.64, 0.09, 0.34, toon(0x748394), { x: -7.95, y: 0.185, z: N.z1 + 0.19 }));
  // shutter
  const shutMat = toon(0xffffff, { map: ribbedShutterTexture(), emissive: 0x3b4654, emissiveIntensity: 0.28 });
  g.add(plane(1.5, 1.9, shutMat, { x: -7.95, y: 1.1, z: N.z1 + 0.032 }));
  g.add(box(0.085, 2.05, 0.11, woodMat, { x: -8.73, y: 1.17, z: N.z1 + 0.04 }));
  g.add(box(0.085, 2.05, 0.11, woodMat, { x: -7.17, y: 1.17, z: N.z1 + 0.04 }));
  g.add(box(1.66, 0.1, 0.12, woodMat, { x: -7.95, y: 2.16, z: N.z1 + 0.045 }));
  g.add(box(1.6, 0.05, 0.1, darkIron, { x: -7.95, y: 0.17, z: N.z1 + 0.04 }));
  g.add(box(0.13, 0.07, 0.05, toon(0x8d9ba8), { x: -7.95, y: 0.42, z: N.z1 + 0.08 }));
  // awning
  const awnMat = toon(0xffffff, { map: awningStripes(), emissive: 0x283b34, emissiveIntensity: 0.28 });
  const awn = box(1.8, 0.045, 0.6, awnMat, { x: -7.95, y: 2.23, z: 1.22, rx: 0.32 });
  g.add(awn);
  // awning support poles
  for (const sx of [-1, 1]) {
    tubeBetween([-7.95 + sx * 0.82, 2.07, 1.47], [-7.95 + sx * 0.82, 2.02, 1.48], 0.018, darkIron, { parent: g, seg: 7 });
  }
  // old shop sign
  g.add(box(1.34, 0.44, 0.06, woodMat, { x: -7.95, y: 2.59, z: N.z1 + 0.055 }));
  const shopMat = new THREE.MeshBasicMaterial({ map: neighborSignTexture(), toneMapped: false });
  g.add(plane(1.27, 0.38, shopMat, { x: -7.95, y: 2.59, z: N.z1 + 0.088 }));

  // bulletin board
  // (buildBulletinBoard imported lazily below via function hoisting avoidance: constructed inline)
  const bTex = bulletinTexture();
  const bb = new THREE.Group();
  bb.position.set(-6.5, 1.52, N.z1 + 0.075);
  const woodB = woodMat;
  bb.add(box(1.0, 0.8, 0.06, woodB, { z: 0 }));
  bb.add(box(1.06, 0.055, 0.12, toon(0x493226), { y: 0.415, z: 0.035 }));
  bb.add(box(1.06, 0.055, 0.12, toon(0x493226), { y: -0.415, z: 0.035 }));
  bb.add(box(0.055, 0.86, 0.12, toon(0x493226), { x: -0.5, z: 0.035 }));
  bb.add(box(0.055, 0.86, 0.12, toon(0x493226), { x: 0.5, z: 0.035 }));
  bb.add(plane(0.9, 0.7, new THREE.MeshBasicMaterial({ map: bTex, toneMapped: true }), { z: 0.038 }));
  bb.add(box(0.64, 0.05, 0.18, toon(0x284d5b), { x: -0.27, y: 0.485, z: 0.06, rz: 0.42 }));
  bb.add(box(0.64, 0.05, 0.18, toon(0x284d5b), { x: 0.27, y: 0.485, z: 0.06, rz: -0.42 }));
  bb.add(box(0.06, 0.07, 0.11, woodMat, { y: 0.45, z: 0.035 }));
  g.add(bb);

  // wall lantern
  const lampX = -6.5, lampZ = 1.2;
  tubeBetween([lampX, 2.47, N.z1 + 0.03], [lampX, 2.52, lampZ], 0.022, darkIron, { parent: g, seg: 8, hull: 1.2 });
  tubeBetween([lampX, 2.52, lampZ], [lampX, 2.46, lampZ], 0.02, darkIron, { parent: g, seg: 8 });
  g.add(cyl(0.045, 0.14, 0.13, toon(0x2e5961), { x: lampX, y: 2.39, z: lampZ, seg: 16, open: true, hull: 1.07, edge: true }));
  g.add(sphere(0.06, basic(0xffe2a6, { toneMapped: false }), { x: lampX, y: 2.33, z: lampZ, seg: 12, rings: 8 }));
  addGlow(g, lampX, 2.34, lampZ, [1.5, 1.3], 0xffbf7a, 0.55);
  addGlow(g, lampX, 2.34, lampZ + 0.05, [2.4, 2.0], 0xffb368, 0.14);
  g.userData.wallLamp = new THREE.Vector3(lampX, 2.28, lampZ + 0.25);

  // small red lantern hanging at the alley entrance
  {
    const ex = N.x1 + 0.28, ey = 2.32, ez = N.z1 + 0.16;
    tubeBetween([N.x1 + 0.02, 2.67, ez], [ex, 2.67, ez], 0.02, toon(0x354656), { parent: g, seg: 7 });
    tubeBetween([ex, 2.67, ez], [ex, 2.5, ez], 0.012, toon(0x354656), { parent: g, seg: 6 });
    const lMat = new THREE.MeshBasicMaterial({ map: lanternTexture(), toneMapped: false });
    const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.3, 16, 1, true), lMat);
    lg.position.set(ex, ey, ez); g.add(lg);
    g.add(cyl(0.085, 0.105, 0.036, toon(0x3a1f16), { x: ex, y: ey + 0.165, z: ez, seg: 16 }));
    g.add(cyl(0.1, 0.08, 0.036, toon(0x3a1f16), { x: ex, y: ey - 0.165, z: ez, seg: 16 }));
    for (const dy of [-0.085, 0, 0.085]) g.add(torus(0.102, 0.007, basic(0xffe0b0, { toneMapped: false }), { x: ex, y: ey + dy, z: ez, rx: Math.PI / 2, radialSeg: 5, tubularSeg: 18 }));
    addGlow(g, ex, ey, ez, [1.1, 1.25], 0xff9465, 0.4);
    addGlow(g, ex, ey, ez, [2.1, 2.0], 0xff7a4f, 0.12);
  }

  // vertical tobacco sign on the corner
  const vx = N.x1 - 0.11, vy = 1.58, vz = N.z1 + 0.12;
  g.add(box(0.26, 1.06, 0.08, toon(0x27473f), { x: vx, y: vy, z: vz }));
  g.add(box(0.08, 0.08, 0.16, darkIron, { x: vx, y: vy + 0.36, z: vz - 0.08 }));
  const vMat = new THREE.MeshBasicMaterial({ map: verticalTobaccoTexture(), toneMapped: false });
  g.add(plane(0.22, 0.9, vMat, { x: vx, y: vy, z: vz + 0.042 }));
  addGlow(g, vx, vy, vz + 0.12, [0.7, 1.3], 0xffd89a, 0.16);

  // ------------------------- alley side facade -------------------------
  const ax = N.x1 + 0.008;
  // sliding wooden door with warm shoji pane
  const doorZ = -2.25;
  g.add(box(0.06, 1.92, 0.9, woodMat, { x: ax + 0.02, y: 0.14 + 0.96, z: doorZ }));
  for (const dz of [-0.48, 0.48]) {
    g.add(box(0.09, 2.0, 0.08, woodLight, { x: ax + 0.035, y: 1.15, z: doorZ + dz }));
  }
  g.add(box(0.09, 0.09, 1.08, woodLight, { x: ax + 0.035, y: 2.12, z: doorZ }));
  const shMat = new THREE.MeshBasicMaterial({ map: shojiTexture(), toneMapped: false });
  g.add(plane(0.5, 0.62, shMat, { x: ax + 0.055, y: 1.52, z: doorZ, ry: Math.PI / 2 }));
  g.add(box(0.03, 0.52, 0.6, woodLight, { x: ax + 0.052, y: 0.72, z: doorZ }));
  g.add(box(0.03, 0.09, 0.58, woodLight, { x: ax + 0.056, y: 0.39, z: doorZ }));
  addGlow(g, ax + 0.16, 1.52, doorZ, [1.35, 1.3], 0xffc681, 0.28);
  // noren curtain (3 panels)
  tubeBetween([ax + 0.13, 2.26, doorZ - 0.62], [ax + 0.13, 2.26, doorZ + 0.62], 0.018, woodLight, { parent: g, seg: 7 });
  for (let i = 0; i < 3; i++) {
    const pz = doorZ - 0.39 + i * 0.39;
    const h = 0.45 + (i === 1 ? 0.02 : 0);
    g.add(box(0.022, h, 0.34, toon(0x2d3f66, { emissive: 0x111b32, emissiveIntensity: 0.28 }), { x: ax + 0.12, y: 2.26 - h / 2, z: pz, rz: 0.03 * (i - 1) }));
  }
  const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.07, 18), basic(0xefe7d2, { toneMapped: false }));
  emblem.position.set(ax + 0.135, 2.02, doorZ); emblem.rotation.y = Math.PI / 2; g.add(emblem);
  // paper lantern
  const lz = -1.55, lx = ax + 0.3, ly = 2.0;
  tubeBetween([ax + 0.03, 2.42, lz], [lx, 2.42, lz], 0.022, darkIron, { parent: g, seg: 7 });
  tubeBetween([lx, 2.42, lz], [lx, 2.22, lz], 0.012, darkIron, { parent: g, seg: 6 });
  const lanternMat = new THREE.MeshBasicMaterial({ map: lanternTexture(), toneMapped: false });
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.34, 16, 1, true), lanternMat);
  lantern.position.set(lx, ly, lz); g.add(lantern);
  g.add(cyl(0.095, 0.12, 0.04, toon(0x3a1f16), { x: lx, y: ly + 0.185, z: lz, seg: 16 }));
  g.add(cyl(0.115, 0.09, 0.04, toon(0x3a1f16), { x: lx, y: ly - 0.185, z: lz, seg: 16 }));
  for (const dy of [-0.1, 0, 0.1]) g.add(torus(0.117, 0.008, basic(0xffe0b0, { toneMapped: false }), { x: lx, y: ly + dy, z: lz, rx: Math.PI / 2, radialSeg: 5, tubularSeg: 20 }));
  addGlow(g, lx, ly, lz, [1.5, 1.6], 0xff9360, 0.45);
  addGlow(g, lx, ly, lz, [2.8, 2.6], 0xff7a4f, 0.13);
  g.userData.lantern = new THREE.Vector3(lx + 0.1, ly, lz);
  // second small shoji window further down the alley
  const wz = -4.55, wy = 1.76;
  g.add(box(0.06, 0.86, 1.0, woodMat, { x: ax + 0.015, y: wy, z: wz }));
  g.add(plane(0.82, 0.68, shMat, { x: ax + 0.05, y: wy, z: wz, ry: Math.PI / 2 }));
  g.add(box(0.06, 0.08, 1.12, woodLight, { x: ax + 0.04, y: wy + 0.45, z: wz }));
  g.add(box(0.08, 0.1, 1.12, woodLight, { x: ax + 0.045, y: wy - 0.4, z: wz }));
  addGlow(g, ax + 0.15, wy, wz, [1.2, 1.2], 0xffc681, 0.14);
  // wall-mounted AC on alley side
  buildACUnit(g, ax + 0.2, 2.36, -4.95, Math.PI / 2, { mounted: true, w: 0.7, h: 0.52, d: 0.3 });
  // pipes
  for (const pz of [-0.75, -3.35, -5.6]) {
    g.add(cyl(0.04, 0.04, N.top - 0.3, toon(0x506276), { x: ax + 0.06, y: 0.14 + (N.top - 0.3) / 2, z: pz, hull: 1.1, seg: 8 }));
  }
  // rear simple service door
  g.add(box(0.8, 1.9, 0.06, woodMat, { x: -7.0, y: 1.09, z: N.z0 - 0.015 }));
  g.add(box(0.3, 0.3, 0.02, basic(0xf5bf7d, { toneMapped: true }), { x: -7.0, y: 1.55, z: N.z0 - 0.052 }));

  return { group: g, wallLamp: g.userData.wallLamp, lantern: g.userData.lantern };
}

/* ================================================================== */
/* Alley dressing + backyard                                           */
/* ================================================================== */
export function buildAlleyAndYard(scene) {
  const g = new THREE.Group();
  g.name = 'alley-yard';
  scene.add(g);

  // alley paving
  const alleyMat = toon(0xffffff, { map: alleyTexture() });
  alleyMat.map.wrapS = alleyMat.map.wrapT = THREE.RepeatWrapping;
  alleyMat.map.repeat.set(1.2, 4.2);
  const ap = plane(1.22, 7.4, alleyMat, { x: -5.2, y: WALK_Y + 0.005, z: -2.72, rx: -Math.PI / 2 });
  ap.receiveShadow = true; g.add(ap);
  // alley drain channel with slats
  g.add(box(0.15, 0.018, 6.6, toon(0x2e3d50), { x: -5.2, y: WALK_Y + 0.02, z: -2.9, edge: false, cast: false }));
  for (let i = 0; i < 14; i++) {
    g.add(box(0.17, 0.012, 0.045, toon(0x8c9bac), { x: -5.2, y: WALK_Y + 0.031, z: -6.0 + i * 0.45, edge: false, cast: false }));
  }
  // AC units against store wall (alley)
  buildACUnit(g, STORE.x0 + 0.22, WALK_Y + 0.36, -2.25, Math.PI / 2, { w: 0.86, h: 0.64, d: 0.36 });
  buildACUnit(g, STORE.x0 + 0.2, 2.1, -4.4, Math.PI / 2, { mounted: true, w: 0.78, h: 0.58, d: 0.32 });
  // pipes / meter on store's alley wall
  for (const pz of [-0.35, -5.55]) {
    g.add(cyl(0.038, 0.038, 3.18, toon(0x3b5964), { x: STORE.x0 - 0.05, y: 0.14 + 1.59, z: pz, hull: 1.1, seg: 8 }));
  }
  g.add(box(0.09, 0.42, 0.3, toon(0xa5b2b8), { x: STORE.x0 - 0.05, y: 1.5, z: -0.95 }));
  g.add(box(0.012, 0.11, 0.15, basic(0xbfe9e3, { toneMapped: false }), { x: STORE.x0 - 0.1, y: 1.56, z: -0.95, edge: false, cast: false }));
  // service lamp on the store wall
  tubeBetween([STORE.x0 - 0.02, 2.42, -3.72], [STORE.x0 - 0.22, 2.42, -3.72], 0.02, toon(0x3b4d5e), { parent: g, seg: 7 });
  g.add(cyl(0.04, 0.13, 0.12, toon(0x2d5962), { x: STORE.x0 - 0.22, y: 2.35, z: -3.72, seg: 14, open: true, hull: 1.06 }));
  g.add(sphere(0.055, basic(0xffe2a2, { toneMapped: false }), { x: STORE.x0 - 0.22, y: 2.29, z: -3.72, seg: 10, rings: 7 }));
  addGlow(g, STORE.x0 - 0.24, 2.29, -3.72, [1.3, 1.25], 0xffc57c, 0.38);
  g.userData.alleyServiceLamp = new THREE.Vector3(STORE.x0 - 0.4, 2.15, -3.72);
  // alley clutter: crates, boxes, bucket
  const crateCols = [0x3e7ea6, 0x4e9c9f, 0x3e7ea6, 0xe58d4e];
  for (let i = 0; i < 3; i++) {
    g.add(box(0.48, 0.3, 0.36, toon(crateCols[i]), { x: -5.48, y: WALK_Y + 0.15 + i * 0.3, z: -3.35 + (i % 2) * 0.02, ry: 0.06 * i }));
    g.add(box(0.3, 0.09, 0.37, toon(0x213a4b), { x: -5.48, y: WALK_Y + 0.2 + i * 0.3, z: -3.35, edge: false, cast: false }));
  }
  g.add(box(0.42, 0.28, 0.32, toon(0xb79062), { x: -5.45, y: WALK_Y + 0.15, z: -4.15, ry: 0.2 }));
  g.add(box(0.44, 0.03, 0.34, toon(0x876b49), { x: -5.45, y: WALK_Y + 0.29, z: -4.15, ry: 0.2, edge: false }));
  g.add(box(0.5, 0.34, 0.42, toon(0xc29b6d), { x: -5.4, y: WALK_Y + 0.17, z: -5.2, ry: -0.12 }));
  g.add(cyl(0.17, 0.13, 0.3, toon(0x4d7590), { x: -5.52, y: WALK_Y + 0.15, z: -5.75, seg: 16, hull: 1.06 }));
  g.add(torus(0.16, 0.018, toon(0x8fa6b7), { x: -5.52, y: WALK_Y + 0.29, z: -5.75, rx: Math.PI / 2, radialSeg: 5, tubularSeg: 18 }));
  // a leaning broom
  tubeBetween([-5.62, WALK_Y + 0.03, -0.25], [-5.66, WALK_Y + 1.05, -0.02], 0.015, toon(0xa0774d), { parent: g, seg: 7 });
  g.add(box(0.18, 0.22, 0.05, toon(0x8f6e3e), { x: -5.62, y: WALK_Y + 0.12, z: -0.26, rz: 0.06 }));

  // ---------------- back yard ----------------
  // boundary wall along the rear edge (z = -8.84)
  const wallMat = toon(0x7f8c9c, { emissive: 0x2e3743, emissiveIntensity: 0.18 });
  const zWall = -8.86, wallH = 1.48;
  // left section (behind neighbour) and right section with gate gap
  g.add(box(3.6, wallH, 0.16, wallMat, { x: -7.2, y: WALK_Y + wallH / 2, z: zWall }));
  g.add(box(5.86, wallH, 0.16, wallMat, { x: 0.0, y: WALK_Y + wallH / 2, z: zWall }));
  // wall top caps
  g.add(box(3.64, 0.06, 0.22, toon(0x9aa6b5), { x: -7.2, y: WALK_Y + wallH + 0.03, z: zWall }));
  g.add(box(5.9, 0.06, 0.22, toon(0x9aa6b5), { x: 0.0, y: WALK_Y + wallH + 0.03, z: zWall }));
  // block joints
  for (const yy of [0.56, 1.02]) {
    g.add(box(3.54, 0.02, 0.012, toon(0x5c6a7c), { x: -7.2, y: WALK_Y + yy, z: zWall + 0.086, edge: false, cast: false }));
    g.add(box(5.8, 0.02, 0.012, toon(0x5c6a7c), { x: 0.0, y: WALK_Y + yy, z: zWall + 0.086, edge: false, cast: false }));
  }
  // metal gate between x=-3.07..-2.93? sections: left edge -5.4..-2.93, right edge -2.93..2.93 : there is overlap!
  // Adjust visually: a gate panel inserted at x=0.1 (covers a gap feel using darker bars)
  g.add(box(1.05, 1.35, 0.03, toon(0x2a394a), { x: 0.1, y: WALK_Y + 0.69, z: zWall + 0.1 }));
  for (let i = 0; i < 8; i++) {
    g.add(cyl(0.016, 0.016, 1.3, toon(0x92a5b9), { x: -0.36 + i * 0.13, y: WALK_Y + 0.68, z: zWall + 0.125, seg: 7 }));
  }
  // hedges along wall
  const bushMats = [toon(0x2e6f5d), toon(0x3a836c), toon(0x255a4e)];
  for (let i = 0; i < 14; i++) {
    const bx = -4.3 + i * 0.5 + Math.sin(i * 2.1) * 0.08, bz = -7.25 - Math.cos(i * 1.7) * 0.08;
    const r = 0.34 + Math.sin(i * 1.3 + 0.5) * 0.07;
    const b = sphere(r, bushMats[i % 3], { x: bx, y: WALK_Y + 0.24 + (i % 2) * 0.05, z: bz, hull: 1.05, seg: 10, rings: 8 });
    b.scale.set(1.1, 0.8, 0.92); g.add(b);
  }
  // yard clutter: gas cylinders, rear AC, dumpster
  for (const dx of [0.55, 0.9]) {
    g.add(cyl(0.14, 0.14, 0.82, toon(0x7e8f9e), { x: STORE.x1 - 0.2 + dx, y: 0.14 + 0.41, z: STORE.z0 - 0.25, seg: 16, hull: 1.05 }));
    g.add(sphere(0.14, toon(0x7e8f9e), { x: STORE.x1 - 0.2 + dx, y: 0.14 + 0.82, z: STORE.z0 - 0.25, seg: 12, rings: 8 }));
    g.add(cyl(0.04, 0.04, 0.12, toon(0x4e5f6f), { x: STORE.x1 - 0.2 + dx, y: 0.14 + 1.0, z: STORE.z0 - 0.25, seg: 10 }));
  }
  // dumpster
  const dump = new THREE.Group(); dump.position.set(-0.5, WALK_Y, -7.05); dump.rotation.y = 0.05; g.add(dump);
  dump.add(box(1.25, 0.86, 0.72, toon(0x2c5d63, { emissive: 0x112727, emissiveIntensity: 0.25 }), { y: 0.48 }));
  dump.add(box(1.3, 0.09, 0.78, toon(0x1f454e), { y: 0.95 }));
  dump.add(box(1.17, 0.24, 0.02, toon(0x255157), { y: 0.8, z: 0.37, edge: false }));
  dump.add(box(0.98, 0.045, 0.025, toon(0x1d3d44), { y: 0.8, z: 0.385, edge: false }));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) dump.add(cyl(0.065, 0.065, 0.06, toon(0x1f2830), { x: sx * 0.48, y: 0.065, z: sz * 0.27, rz: Math.PI / 2, seg: 10, edge: false }));
  // rear AC against store back wall
  buildACUnit(g, -2.55, WALK_Y + 0.36, STORE.z0 - 0.22, Math.PI, { w: 0.82, h: 0.6, d: 0.33 });
  // some stacked blue crates at back
  for (let i = 0; i < 2; i++) {
    g.add(box(0.48, 0.3, 0.36, toon(0x3e7ea6, { emissive: 0x173342, emissiveIntensity: 0.3 }), { x: -3.85, y: WALK_Y + 0.15 + i * 0.3, z: -6.95, ry: 0.12 * i }));
  }
  // little drain pipes
  g.add(cyl(0.04, 0.04, 2.8, toon(0x3b5964), { x: 2.7, y: 0.14 + 1.4, z: -8.7, seg: 8 }));

  // small rear yard behind neighbour (dark garden + trees/bush)
  for (let i = 0; i < 4; i++) {
    const b = sphere(0.42 + i * 0.05, bushMats[i % 3], { x: -8.3 + i * 0.6, y: WALK_Y + 0.35, z: -7.45 - (i % 2) * 0.22, hull: 1.05, seg: 10, rings: 8 });
    b.scale.set(1.1, 0.9 + i * 0.08, 0.95); g.add(b);
  }
  g.add(cyl(0.09, 0.12, 2.0, toon(0x544236), { x: -6.9, y: 0.14 + 1.0, z: -7.6, seg: 10, hull: 1.07 }));
  const crown = sphere(0.8, bushMats[0], { x: -6.9, y: 2.55, z: -7.6, hull: 1.04, seg: 12, rings: 10 });
  crown.scale.set(1.05, 0.85, 1.0); g.add(crown);
  const crown2 = sphere(0.55, bushMats[1], { x: -6.3, y: 2.3, z: -7.5, hull: 1.04, seg: 12, rings: 10 });
  g.add(crown2);

  return { group: g, alleyServiceLamp: g.userData.alleyServiceLamp };
}

/* ================================================================== */
/* Rooftop kit                                                         */
/* ================================================================== */
export function buildRooftop(scene) {
  const g = new THREE.Group();
  g.name = 'rooftop';
  scene.add(g);
  const roofTop = STORE.roof + 0.22;
  const padMat = toon(0x76889a);
  const units = [
    { x: -2.8, z: -4.85, w: 0.86, h: 0.64, d: 0.42, ry: 0 },
    { x: -1.25, z: -5.15, w: 0.76, h: 0.56, d: 0.36, ry: 0 },
  ];
  for (const u of units) {
    g.add(box(u.w + 0.2, 0.06, u.d + 0.24, padMat, { x: u.x, y: roofTop + 0.03, z: u.z }));
    buildACUnit(g, u.x, roofTop + 0.06 + u.h / 2, u.z, u.ry, { w: u.w, h: u.h, d: u.d });
  }
  // duct between units
  tubeBetween([-2.8, roofTop + 0.5, -4.62], [-1.7, roofTop + 0.45, -4.95], 0.075, toon(0x8ea0b0), { parent: g, seg: 10, hull: [1.12, 1.006, 1.12] });
  // vents
  for (const [vx, vz, vh] of [[-4.0, -5.65, 0.5], [-3.55, -5.8, 0.38], [0.9, -5.5, 0.56]]) {
    g.add(cyl(0.085, 0.085, vh, toon(0x7c909f), { x: vx, y: roofTop + vh / 2, z: vz, seg: 12, hull: 1.07 }));
    g.add(cyl(0.15, 0.09, 0.1, toon(0x566b7c), { x: vx, y: roofTop + vh + 0.04, z: vz, seg: 12, hull: 1.05 }));
  }
  // rooftop water tank
  g.add(box(0.9, 0.08, 0.9, toon(0x53677b), { x: -3.85, y: roofTop + 0.04, z: -2.8 }));
  g.add(cyl(0.38, 0.38, 0.72, toon(0x7e95a8), { x: -3.85, y: roofTop + 0.46, z: -2.8, seg: 20, hull: 1.04 }));
  g.add(cyl(0.42, 0.42, 0.07, toon(0x6e8497), { x: -3.85, y: roofTop + 0.84, z: -2.8, seg: 20 }));
  g.add(cyl(0.16, 0.16, 0.07, toon(0x546a7e), { x: -3.85, y: roofTop + 0.9, z: -2.8, seg: 14 }));
  for (const dy of [0.25, 0.5, 0.72]) {
    g.add(torus(0.385, 0.018, toon(0x5d7387), { x: -3.85, y: roofTop + dy, z: -2.8, rx: Math.PI / 2, radialSeg: 5, tubularSeg: 24 }));
  }
  tubeBetween([-3.5, roofTop + 0.18, -2.8], [-2.8, roofTop + 0.2, -4.78], 0.035, toon(0x7e95a8), { parent: g, seg: 8 });
  // antenna mast
  const mx = -4.05, mz = -5.8;
  g.add(cyl(0.028, 0.035, 1.5, toon(0x5f7183), { x: mx, y: roofTop + 0.75, z: mz, seg: 8, hull: 1.15 }));
  for (const [yy, ww] of [[roofTop + 1.1, 0.7], [roofTop + 1.25, 0.55], [roofTop + 1.4, 0.4]]) {
    g.add(cyl(0.012, 0.012, ww, toon(0x5f7183), { x: mx, y: yy, z: mz, rz: Math.PI / 2, seg: 6 }));
  }
  g.add(sphere(0.035, basic(0xff665e, { toneMapped: false }), { x: mx, y: roofTop + 1.52, z: mz, seg: 8, rings: 6 }));
  addGlow(g, mx, roofTop + 1.52, mz, [0.4, 0.4], 0xff5a54, 0.45);
  // roof corner drain
  g.add(cyl(0.05, 0.05, 0.06, toon(0x334656), { x: 1.52, y: roofTop + 0.04, z: -6.0, seg: 10, edge: false }));
  return g;
}
