import * as THREE from 'three';
import {
  toon, basic, mesh, box, plane, cyl, sphere, torus, tubeBetween,
  addEdges, canvasTexture, text, rr, addGlow, hullMaterial,
  atlasPlaneGeometry,
} from './materials.js';
import {
  vendingFrontTexture, bulletinTexture, addressPlateTexture,
  awningStripes, ribbedShutterTexture, woodTexture,
} from './textures.js';
import { WALK_Y, STORE, NEIGHBOR } from './layout.js';

const INK = 0x121d31;

/* ================================================================== */
/* Vending machine                                                     */
/* ================================================================== */
export function buildVendingMachine(parent, x, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, WALK_Y, z);
  g.rotation.y = ry;
  parent.add(g);

  const bodyMat = toon(0xe4eef2, { emissive: 0x4c5b62, emissiveIntensity: 0.26 });
  const teal = toon(0x2a849c, { emissive: 0x174754, emissiveIntensity: 0.3 });
  g.add(box(0.92, 1.78, 0.68, bodyMat, { y: 0.93, z: 0 }));
  g.add(box(0.95, 0.12, 0.7, toon(0xd3e3e9), { y: 1.88, z: 0 }));
  g.add(box(0.96, 0.045, 0.715, teal, { y: 1.815, z: 0, edge: false }));
  g.add(box(0.96, 0.05, 0.715, toon(0x2b8da3), { y: 0.055, z: 0, edge: false }));
  // side colour bands
  g.add(box(0.025, 1.2, 0.46, teal, { x: -0.466, y: 1.02, z: 0, edge: false }));
  g.add(box(0.025, 1.2, 0.46, teal, { x: 0.466, y: 1.02, z: 0, edge: false }));
  // feet
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(box(0.08, 0.05, 0.08, toon(0x344551), { x: sx * 0.36, y: 0.025, z: sz * 0.25, edge: false }));
  }
  // luminous front
  const frontMat = new THREE.MeshBasicMaterial({ map: vendingFrontTexture(), toneMapped: false });
  const front = plane(0.85, 1.7, frontMat, { x: 0, y: 0.96, z: 0.3415 });
  front.renderOrder = 3; g.add(front);
  // dispenser lip and coin/return details
  g.add(box(0.42, 0.035, 0.075, toon(0x354554), { x: -0.02, y: 0.355, z: 0.375 }));
  g.add(box(0.11, 0.2, 0.04, toon(0x4e6271), { x: 0.34, y: 0.88, z: 0.36 }));
  g.add(box(0.055, 0.016, 0.02, basic(0xffd76e, { toneMapped: false }), { x: 0.34, y: 0.93, z: 0.383, edge: false, cast: false }));
  g.add(box(0.055, 0.016, 0.02, basic(0x9ff2ff, { toneMapped: false }), { x: 0.34, y: 0.88, z: 0.383, edge: false, cast: false }));
  g.add(box(0.06, 0.05, 0.02, toon(0x1d2a36), { x: 0.34, y: 0.82, z: 0.383, edge: false, cast: false }));
  // small snowflake-ish emblem cap
  g.add(cyl(0.09, 0.09, 0.02, toon(0xf1a04d, { emissive: 0x7e4a1e, emissiveIntensity: 0.35 }), { x: -0.32, y: 1.88 + 0.062, z: 0.16, seg: 18, edge: false }));

  // glow + local light
  addGlow(g, 0, 1.1, 0.55, [2.1, 2.5], 0xa6e7ff, 0.22);
  addGlow(g, 0, 0.25, 0.45, 1.2, 0xa6e7ff, 0.14);
  const light = new THREE.PointLight(0x9fdcff, 10, 4.6, 2.0);
  light.position.set(0, 1.1, 0.75);
  g.add(light);

  return { group: g, frontMat, light };
}

/* ================================================================== */
/* Recycling bin                                                       */
/* ================================================================== */
export function buildRecycleBin(parent, x, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, WALK_Y, z);
  g.rotation.y = ry;
  parent.add(g);
  const body = toon(0xe2e8e6, { emissive: 0x4c5555, emissiveIntensity: 0.22 });
  const lid = toon(0x3c808c, { emissive: 0x1c4248, emissiveIntensity: 0.25 });
  g.add(box(0.64, 0.8, 0.4, body, { y: 0.42 }));
  g.add(box(0.68, 0.075, 0.44, lid, { y: 0.85 }));
  g.add(box(0.66, 0.06, 0.42, toon(0x2c6f7a), { y: 0.065, edge: false }));
  // openings + labels
  for (let i = 0; i < 2; i++) {
    const sx = i === 0 ? -0.155 : 0.155;
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.075, 18), basic(0x14222e));
    hole.position.set(sx, 0.66, 0.203); g.add(hole);
    const rim = torus(0.08, 0.012, toon(0xa6b5b9), { x: sx, y: 0.66, z: 0.207, radialSeg: 6, tubularSeg: 18 });
    g.add(rim);
    const lab = box(0.25, 0.1, 0.015, toon(i === 0 ? 0x55a9c9 : 0x74b67a, { emissive: i === 0 ? 0x224e60 : 0x2d512f, emissiveIntensity: 0.3 }), { x: sx, y: 0.44, z: 0.207, edge: false });
    g.add(lab);
    const lab2 = box(0.17, 0.03, 0.017, toon(0xf3ecd7), { x: sx, y: 0.44, z: 0.212, edge: false, cast: false });
    g.add(lab2);
  }
  return g;
}

/* ================================================================== */
/* Bicycle                                                             */
/* ================================================================== */
export function buildBike(parent, x, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, WALK_Y, z);
  g.rotation.y = ry;
  parent.add(g);

  const tireMat = toon(0x172232);
  const rimMat = toon(0xc4d2dd, { emissive: 0x4f5d6b, emissiveIntensity: 0.2 });
  const frameMat = toon(0x3f8f95, { emissive: 0x173e42, emissiveIntensity: 0.3 });
  const creamMat = toon(0xe9dfc8, { emissive: 0x5f5542, emissiveIntensity: 0.2 });
  const darkMat = toon(0x25323f);
  const steelMat = toon(0xb7c6d3, { emissive: 0x4f5c68, emissiveIntensity: 0.25 });
  const saddleMat = toon(0x5b3f33);

  const wheelY = 0.37;
  const wheelZ = [-0.52, 0.56];
  const spokeMat = new THREE.LineBasicMaterial({ color: 0xb8c9da, transparent: true, opacity: 0.7 });

  function makeWheel(wz) {
    const tire = torus(0.33, 0.038, tireMat, {
      x: 0, y: wheelY, z: wz, ry: Math.PI / 2, hull: 1.05, radialSeg: 7, tubularSeg: 26,
    });
    g.add(tire);
    const rim = torus(0.288, 0.011, rimMat, { x: 0, y: wheelY, z: wz, ry: Math.PI / 2, radialSeg: 5, tubularSeg: 26 });
    g.add(rim);
    // spokes
    const pts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.cos(a) * 0.285, Math.sin(a) * 0.285, 0));
    }
    const spokeGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const spokes = new THREE.LineSegments(spokeGeo, spokeMat);
    spokes.rotation.y = Math.PI / 2;
    spokes.position.set(0, wheelY, wz);
    spokes.raycast = () => {};
    g.add(spokes);
    // hub
    g.add(cyl(0.033, 0.033, 0.11, steelMat, { x: 0, y: wheelY, z: wz, rz: Math.PI / 2, seg: 12, hull: 1.08 }));
    // fender (upper arc)
    const fGeo = new THREE.TorusGeometry(0.368, 0.022, 6, 20, Math.PI * 0.92);
    fGeo.rotateZ(Math.PI * 0.04);
    fGeo.rotateY(Math.PI / 2);
    const fender = mesh(fGeo, frameMat, { x: 0, y: wheelY, z: wz, hull: 1.07 });
    g.add(fender);
  }
  makeWheel(wheelZ[0]);
  makeWheel(wheelZ[1]);

  const bb = [0, 0.365, -0.08];
  const rear = [0, wheelY, wheelZ[0]];
  const front = [0, wheelY, wheelZ[1]];
  const seatCluster = [0, 0.82, -0.27];
  const seatTop = [0, 0.98, -0.3];
  const headTop = [0, 0.97, 0.35];
  const headBot = [0, 0.74, 0.42];
  const T = (a, b, r, m = frameMat, hull = 1.24) => tubeBetween(a, b, r, m, { parent: g, hull, seg: 10 });

  // frame triangles
  T(rear, bb, 0.018);
  T(bb, headBot, 0.026);
  T(seatCluster, headTop, 0.022);
  T(bb, seatTop, 0.024);
  T(headTop, headBot, 0.03);
  T(rear, seatCluster, 0.016, frameMat, 1.22);
  T(headBot, front, 0.02, steelMat, 1.24);
  // seat post + saddle
  T(seatTop, [0, 1.06, -0.31], 0.016, steelMat);
  const saddle = sphere(0.11, saddleMat, { x: 0, y: 1.075, z: -0.32, hull: 1.08, seg: 16, rings: 10 });
  saddle.scale.set(1.05, 0.36, 1.65); g.add(saddle);
  // handlebar stem + bar
  T(headTop, [0, 1.15, 0.35], 0.018, steelMat);
  const barPts = [
    [0.27, 1.14, 0.28], [0.1, 1.17, 0.35], [-0.1, 1.17, 0.35], [-0.27, 1.14, 0.28],
  ];
  T(barPts[0], barPts[1], 0.018, steelMat);
  T(barPts[1], barPts[2], 0.018, steelMat);
  T(barPts[2], barPts[3], 0.018, steelMat);
  // grips
  tubeBetween([0.285, 1.138, 0.27], [0.2, 1.155, 0.315], 0.028, darkMat, { parent: g, seg: 10, hull: 1.06 });
  tubeBetween([-0.285, 1.138, 0.27], [-0.2, 1.155, 0.315], 0.028, darkMat, { parent: g, seg: 10, hull: 1.06 });
  // bell
  const bell = sphere(0.035, toon(0xf1c959), { x: 0.1, y: 1.21, z: 0.354, hull: 1.07, seg: 10, rings: 8 });
  bell.scale.set(1, 0.7, 1); g.add(bell);

  // chainring + crank + pedals
  g.add(torus(0.085, 0.012, steelMat, { x: 0.052, y: bb[1], z: bb[2], ry: Math.PI / 2, radialSeg: 5, tubularSeg: 22 }));
  tubeBetween([0.062, bb[1], bb[2]], [0.075, bb[1] - 0.14, bb[2] + 0.11], 0.012, steelMat, { parent: g, seg: 8 });
  g.add(box(0.09, 0.022, 0.07, darkMat, { x: 0.075, y: bb[1] - 0.145, z: bb[2] + 0.12 }));
  tubeBetween([-0.06, bb[1], bb[2]], [-0.072, bb[1] + 0.13, bb[2] - 0.11], 0.012, steelMat, { parent: g, seg: 8 });
  g.add(box(0.09, 0.022, 0.07, darkMat, { x: -0.072, y: bb[1] + 0.135, z: bb[2] - 0.12 }));
  // chain guard
  g.add(box(0.022, 0.085, 0.52, frameMat, { x: 0.07, y: 0.43, z: -0.3, edge: false }));
  // rear rack
  const rack = [0.11, 0.84, -0.82];
  for (const sx of [-1, 1]) {
    tubeBetween([sx * 0.1, 0.84, -0.82], [sx * 0.1, 0.86, -0.3], 0.012, steelMat, { parent: g, seg: 8 });
    tubeBetween([sx * 0.1, 0.84, -0.6], [sx * 0.045, wheelY, wheelZ[0]], 0.01, steelMat, { parent: g, seg: 8 });
  }
  for (const rz of [-0.82, -0.64, -0.46, -0.3]) {
    tubeBetween([-0.1, 0.845, rz], [0.1, 0.845, rz], 0.01, steelMat, { parent: g, seg: 8 });
  }

  // front basket (wire frame)
  const bx = 0, by = 0.95, bz = 0.68, bw = 0.36, bh = 0.23, bd = 0.27;
  const X = bw / 2, Y = bh / 2, Z = bd / 2;
  const corners = [[-X, -Y, -Z], [X, -Y, -Z], [X, -Y, Z], [-X, -Y, Z], [-X, Y, -Z], [X, Y, -Z], [X, Y, Z], [-X, Y, Z]];
  const bar = (a, b3) => tubeBetween(
    [bx + a[0], by + a[1], bz + a[2]], [bx + b3[0], by + b3[1], bz + b3[2]],
    0.008, steelMat, { parent: g, seg: 6, cast: false },
  );
  for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) bar(corners[i], corners[j]);
  // extra wires
  for (let k = -1; k <= 1; k++) {
    const t = k * 0.1;
    bar([t, -Y, -Z], [t, Y, -Z]);
    bar([t, -Y, Z], [t, Y, Z]);
    bar([-X, -Y, t], [-X, Y, t]);
    bar([X, -Y, t], [X, Y, t]);
  }
  // support struts to fork
  tubeBetween([-0.11, 0.84, bz + 0.06], [-0.02, 0.72, 0.43], 0.011, steelMat, { parent: g, seg: 8 });
  tubeBetween([0.11, 0.84, bz + 0.06], [0.02, 0.72, 0.43], 0.011, steelMat, { parent: g, seg: 8 });
  // something in the basket: paper bag + green onion
  g.add(box(0.17, 0.19, 0.11, toon(0xf1e4c8, { emissive: 0x665b48, emissiveIntensity: 0.2 }), { x: 0.03, y: by - 0.01, z: bz, edge: false }));
  g.add(box(0.172, 0.045, 0.112, toon(0xf08b4e), { x: 0.03, y: by + 0.03, z: bz, edge: false, cast: false }));
  tubeBetween([-0.08, by + 0.02, bz + 0.02], [-0.15, by + 0.26, bz - 0.02], 0.014, toon(0x6fb173), { parent: g, seg: 7 });
  tubeBetween([-0.06, by + 0.02, bz - 0.01], [-0.09, by + 0.24, bz - 0.07], 0.012, toon(0x86c884), { parent: g, seg: 7 });

  // kickstand
  tubeBetween([-0.04, 0.33, -0.13], [-0.2, 0.03, -0.28], 0.012, steelMat, { parent: g, seg: 8 });
  // rear reflector
  g.add(box(0.03, 0.06, 0.02, basic(0xff6a4c, { toneMapped: false }), { x: 0, y: 0.65, z: -0.9, edge: false, cast: false }));

  return g;
}

/* ================================================================== */
/* Umbrella stand                                                      */
/* ================================================================== */
export function buildUmbrellaStand(parent, x, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, WALK_Y, z);
  g.rotation.y = ry;
  parent.add(g);

  const metal = toon(0x8fa2b3, { emissive: 0x3c4956, emissiveIntensity: 0.22 });
  g.add(cyl(0.17, 0.15, 0.035, toon(0x425566), { y: 0.02, seg: 20 }));
  g.add(cyl(0.13, 0.13, 0.015, toon(0x263847), { y: 0.04, seg: 20 }));
  g.add(torus(0.16, 0.017, metal, { y: 0.42, rx: Math.PI / 2, radialSeg: 7, tubularSeg: 24, hull: 1.08 }));
  g.add(torus(0.155, 0.015, metal, { y: 0.24, rx: Math.PI / 2, radialSeg: 7, tubularSeg: 24, hull: 1.08 }));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const px = Math.sin(a) * 0.158, pz = Math.cos(a) * 0.158;
    tubeBetween([px, 0.035, pz], [px, 0.42, pz], 0.011, metal, { parent: g, seg: 7, hull: 1.2 });
  }
  // little "かさ" label
  const lbl = canvasTexture(160, 64, (cg, W, H) => {
    cg.fillStyle = '#f4ead2'; rr(cg, 3, 3, W - 6, H - 6, 12); cg.fill();
    text(cg, 'かさ', W / 2, H / 2 + 2, { size: 34, weight: 800, color: '#25545a', align: 'center' });
  });
  g.add(plane(0.18, 0.07, new THREE.MeshBasicMaterial({ map: lbl, toneMapped: false }), { x: 0, y: 0.35, z: 0.165 }));

  const palette = [
    { c: 0xcfe3ee, handle: 0xf2ead8, clear: true },
    { c: 0xf3c75a, handle: 0x3b4655 },
    { c: 0xf08ea9, handle: 0xf6ecd9 },
    { c: 0x31527c, handle: 0xcaa676 },
    { c: 0x7ecab8, handle: 0x3b4655 },
  ];
  palette.forEach((p, i) => {
    const a = (i / palette.length) * Math.PI * 2 + 0.4;
    const u = new THREE.Group();
    const r = 0.075;
    u.position.set(Math.sin(a) * r, 0, Math.cos(a) * r);
    u.rotation.z = Math.sin(a) * 0.14;
    u.rotation.x = -Math.cos(a) * 0.14;
    u.rotation.y = a;
    const mat = toon(p.c, { emissive: p.c, emissiveIntensity: 0.12 });
    // folded canopy: narrow top, wider lower end
    const canopyGeo = new THREE.CylinderGeometry(0.026, 0.074, 0.56, 8, 1);
    const canopy = mesh(canopyGeo, mat, { y: 0.52, hull: 1.06, seg: 8 });
    u.add(canopy);
    // a couple of rib folds
    u.add(torus(0.066, 0.007, toon(0xffffff, { emissive: 0x8a8475, emissiveIntensity: 0.2 }), { y: 0.27, rx: Math.PI / 2, radialSeg: 5, tubularSeg: 12 }));
    u.add(cyl(0.01, 0.01, 0.16, metal, { y: 0.86, seg: 7 }));
    u.add(cyl(0.018, 0.012, 0.07, toon(p.handle), { y: 0.95, seg: 10 }));
    // J handle
    u.add(torus(0.04, 0.013, toon(p.handle), { x: 0.04, y: 0.97, radialSeg: 6, tubularSeg: 14, arc: Math.PI, rz: 0, hull: 1.05 }));
    // bottom tip
    u.add(cyl(0.014, 0.008, 0.1, metal, { y: 0.17, seg: 7 }));
    g.add(u);
  });

  return g;
}

/* ================================================================== */
/* Bulletin board                                                      */
/* ================================================================== */
export function buildBulletinBoard(parent, x, y, z, ry = 0, tex = bulletinTexture()) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  parent.add(g);

  const wood = toon(0x6a4b39);
  const woodDark = toon(0x493227);
  g.add(box(1.0, 0.8, 0.06, wood, { z: 0 }));
  g.add(box(1.04, 0.055, 0.11, woodDark, { y: 0.42, z: 0.03 }));
  g.add(box(1.04, 0.055, 0.11, woodDark, { y: -0.42, z: 0.03 }));
  g.add(box(0.055, 0.86, 0.11, woodDark, { x: -0.5, z: 0.03 }));
  g.add(box(0.055, 0.86, 0.11, woodDark, { x: 0.5, z: 0.03 }));
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: true });
  g.add(plane(0.9, 0.7, mat, { y: 0, z: 0.036 }));
  // little roof
  g.add(box(0.64, 0.045, 0.17, toon(0x294e5a), { x: -0.28, y: 0.49, z: 0.045, rz: 0.42 }));
  g.add(box(0.64, 0.045, 0.17, toon(0x294e5a), { x: 0.28, y: 0.49, z: 0.045, rz: -0.42 }));
  g.add(box(0.06, 0.06, 0.1, woodDark, { y: 0.455, z: 0.03 }));
  return g;
}

/* ================================================================== */
/* Air conditioner outdoor unit                                        */
/* ================================================================== */
export function buildACUnit(parent, x, y, z, ry = 0, opts = {}) {
  const w = opts.w ?? 0.82, h = opts.h ?? 0.62, d = opts.d ?? 0.34;
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  parent.add(g);
  const bodyMat = toon(opts.color ?? 0xdde5e4, { emissive: 0x566263, emissiveIntensity: 0.2 });
  g.add(box(w, h, d, bodyMat, { y: 0 }));
  g.add(box(w + 0.02, 0.045, d + 0.02, toon(0xbfcbd0), { y: h / 2 - 0.015 }));
  // fan
  const fanX = -w * 0.15;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(h * 0.38, 24), basic(0x263748));
  disc.position.set(fanX, 0, d / 2 + 0.006); g.add(disc);
  g.add(torus(h * 0.4, 0.02, toon(0xe7eef0), { x: fanX, y: 0, z: d / 2 + 0.02, radialSeg: 7, tubularSeg: 24 }));
  // blades
  for (let i = 0; i < 4; i++) {
    const blade = box(h * 0.27, 0.055, 0.018, toon(0x8fa1b1), {
      x: fanX, y: 0, z: d / 2 + 0.02, rz: i * Math.PI / 2 + 0.5, edge: false, cast: false,
    });
    blade.position.x = fanX + Math.cos(i * Math.PI / 2 + 0.5) * h * 0.12;
    blade.position.y = Math.sin(i * Math.PI / 2 + 0.5) * h * 0.12;
    g.add(blade);
  }
  g.add(cyl(h * 0.08, h * 0.08, 0.03, toon(0xcbd6db), { x: fanX, y: 0, z: d / 2 + 0.035, rx: Math.PI / 2, seg: 12, edge: false }));
  // louvre vents right side
  for (let i = 0; i < 6; i++) {
    g.add(box(w * 0.2, 0.012, 0.012, basic(0x4c5d6d), { x: w * 0.29, y: h * 0.18 - i * 0.05, z: d / 2 + 0.006, edge: false, cast: false }));
  }
  // label
  g.add(box(w * 0.22, 0.055, 0.012, toon(0x2f7e88), { x: w * 0.29, y: -h * 0.3, z: d / 2 + 0.008, edge: false, cast: false }));
  // pipe
  tubeBetween([w * 0.42, -h * 0.25, -d * 0.25], [w * 0.62, -h * 0.25, -d * 0.25], 0.028, toon(0xd8d4c5), { parent: g, seg: 8 });
  if (opts.mounted) {
    // wall bracket
    g.add(box(w * 0.9, 0.035, d * 0.8, toon(0x5b6d7d), { y: -h / 2 - 0.025, z: -0.02 }));
    for (const sx of [-1, 1]) {
      g.add(box(0.045, 0.045, d * 0.9, toon(0x4f6172), { x: sx * w * 0.32, y: -h / 2 - 0.05, z: -0.02 }));
    }
  } else {
    g.add(box(w * 0.9, 0.06, d * 0.9, toon(0x697a89), { y: -h / 2 - 0.03 }));
  }
  // little water droplets below? subtle blue drip stain
  return g;
}

/* ================================================================== */
/* Potted plant                                                        */
/* ================================================================== */
export function buildPottedPlant(parent, x, z, scale = 1, kind = 0) {
  const g = new THREE.Group();
  g.position.set(x, WALK_Y, z);
  g.scale.setScalar(scale);
  parent.add(g);
  const potMat = toon(kind === 0 ? 0xb26e52 : 0x3f6a77, { emissive: 0x3d2a21, emissiveIntensity: 0.2 });
  g.add(cyl(0.16, 0.115, 0.26, potMat, { y: 0.13, hull: 1.07, seg: 16 }));
  g.add(cyl(0.17, 0.17, 0.045, potMat, { y: 0.26, hull: 1.05, seg: 16 }));
  g.add(cyl(0.135, 0.135, 0.02, toon(0x332920), { y: 0.287, seg: 16, edge: false }));
  const leafMats = [toon(0x3f8b68, { emissive: 0x1c3e30, emissiveIntensity: 0.25 }), toon(0x58a473, { emissive: 0x244a35, emissiveIntensity: 0.25 }), toon(0x2f755d, { emissive: 0x17382d, emissiveIntensity: 0.25 })];
  const blobs = kind === 0
    ? [[0, 0.55, 0, 0.23], [0.14, 0.48, 0.04, 0.17], [-0.13, 0.5, -0.03, 0.18], [0.02, 0.74, -0.02, 0.16], [-0.05, 0.62, 0.13, 0.14]]
    : [[0, 0.42, 0, 0.18], [0.1, 0.62, 0.02, 0.14], [-0.09, 0.6, 0.03, 0.13], [0.0, 0.84, 0, 0.16], [-0.02, 0.75, 0.05, 0.11]];
  blobs.forEach((b, i) => {
    const s = sphere(b[3], leafMats[i % 3], { x: b[0], y: b[1], z: b[2], hull: 1.06, seg: 10, rings: 8 });
    s.scale.set(1, kind === 0 ? 0.92 : 1.15, 1); g.add(s);
  });
  // stems
  if (kind === 1) {
    for (const [sx, h] of [[-0.08, 0.7], [0.04, 0.9], [0.09, 0.72]]) {
      tubeBetween([sx * 0.4, 0.29, 0], [sx, h, 0.02], 0.012, toon(0x3d7e59), { parent: g, seg: 6 });
    }
  }
  // tiny flowers
  for (const [fx, fy, fz, col] of kind === 0
    ? [[0.16, 0.65, 0.09, 0xf2a0b6], [-0.15, 0.62, 0.07, 0xf2d07a], [0.05, 0.8, 0.1, 0xf4e6d0]]
    : [[0.05, 0.73, 0.08, 0xf5a7b9], [-0.08, 0.66, 0.08, 0xffe28e]]) {
    g.add(sphere(0.032, toon(col, { emissive: col, emissiveIntensity: 0.35 }), { x: fx, y: fy, z: fz, seg: 8, rings: 6, cast: false }));
  }
  return g;
}

/* ================================================================== */
/* Utility poles + wires                                               */
/* ================================================================== */
function poleTextureBand() {
  return null;
}

export function buildUtilityPole(parent, x, z, opts = {}) {
  const g = new THREE.Group();
  const baseY = opts.groundY ?? WALK_Y;
  g.position.set(x, baseY, z);
  parent.add(g);

  const H = opts.height ?? 5.6;
  const concrete = toon(opts.color ?? 0x8795a6, { emissive: 0x343f4c, emissiveIntensity: 0.2 });
  const metal = toon(0x4b5b6c);
  const insulator = toon(0xdbe5e8, { emissive: 0x606a70, emissiveIntensity: 0.22 });
  const wireMat = toon(0x2c3b4c);
  // main shaft (slight taper)
  g.add(cyl(0.095, 0.145, H, concrete, { y: H / 2, hull: [1.1, 1.004, 1.1], seg: 14 }));
  g.add(cyl(0.08, 0.09, 0.1, concrete, { y: H + 0.04, seg: 12, hull: 1.08 }));
  // hazard bands
  for (let i = 0; i < 3; i++) {
    g.add(cyl(0.15, 0.15, 0.16, toon(i % 2 === 0 ? 0xe3bb4f : 0x2a3644), { y: 0.95 + i * 0.16, seg: 16, edge: false, cast: false }));
  }
  // step bolts
  for (let i = 0; i < 9; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    g.add(box(0.18, 0.018, 0.018, metal, { x: side * 0.12, y: 1.8 + i * 0.36, z: 0, edge: false, cast: false }));
  }
  // crossarms
  const armYs = [H - 0.34, H - 0.72];
  const armLens = [1.72, 1.34];
  const anchors = [];
  armYs.forEach((ay, ai) => {
    g.add(box(armLens[ai], 0.085, 0.095, toon(0x4d5d6d), { y: ay }));
    g.add(box(armLens[ai] * 0.6, 0.05, 0.07, metal, { y: ay - 0.11 }));
    for (const sx of [-1, 1]) {
      tubeBetween([sx * armLens[ai] * 0.3, ay - 0.05, 0], [sx * 0.08, ay - 0.4, 0], 0.015, metal, { parent: g, seg: 6, cast: false });
    }
    const xs = [-0.38, -0.19, 0, 0.19, 0.38];
    xs.forEach((u) => {
      const ix = u * armLens[ai] / 0.86;
      g.add(cyl(0.036, 0.05, 0.14, insulator, { x: ix, y: ay + 0.11, seg: 10, hull: 1.06, cast: false }));
      g.add(sphere(0.045, insulator, { x: ix, y: ay + 0.19, seg: 10, rings: 7, hull: 1.06, cast: false }));
      if (Math.abs(u) < 0.3) anchors.push([x + ix, baseY + ay + 0.19, z]);
    });
  });
  // pole-mounted transformer
  if (opts.transformer) {
    const ty = H - 1.65;
    g.add(cyl(0.21, 0.21, 0.62, toon(0x6e7e8f), { x: 0.3, y: ty, seg: 16, hull: 1.07 }));
    for (const dy of [-0.2, 0, 0.2]) g.add(torus(0.212, 0.018, metal, { x: 0.3, y: ty + dy, rx: Math.PI / 2, radialSeg: 5, tubularSeg: 18 }));
    g.add(cyl(0.21, 0.21, 0.05, toon(0x7d8c9b), { x: 0.3, y: ty + 0.33, seg: 16, edge: false }));
    g.add(cyl(0.07, 0.07, 0.18, insulator, { x: 0.3, y: ty + 0.43, seg: 10, hull: 1.08 }));
    g.add(box(0.4, 0.07, 0.12, metal, { x: 0.16, y: ty - 0.12 }));
    // cables down the pole
    tubeBetween([0.32, ty - 0.32, 0.02], [0.09, 1.1, 0.04], 0.017, toon(0x222e3c), { parent: g, seg: 7, cast: false });
  }
  // a little grey junction box
  if (opts.box) {
    g.add(box(0.24, 0.32, 0.17, toon(0x9caab5), { x: -0.04, y: 2.35, z: 0.17 }));
    g.add(box(0.16, 0.02, 0.18, toon(0x546574), { x: -0.04, y: 2.44, z: 0.172, edge: false }));
  }
  return { group: g, anchors, height: H };
}

export function addWire(parent, a, b, sag = 0.5, radius = 0.012, color = 0x101927) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  mid.y -= sag * 2;
  const curve = new THREE.QuadraticBezierCurve3(va, mid, vb);
  const geo = new THREE.TubeGeometry(curve, 28, radius, 5, false);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, toneMapped: false }));
  m.castShadow = false; m.receiveShadow = false; m.raycast = () => {};
  parent.add(m);
  return m;
}

/* ================================================================== */
/* Convex traffic mirror + street signs                                */
/* ================================================================== */
export function mirrorTexture() {
  return canvasTexture(256, 256, (g, W, H) => {
    const grd = g.createLinearGradient(0, 0, W, H);
    grd.addColorStop(0, '#a8d8f3');
    grd.addColorStop(0.45, '#4f7fa8');
    grd.addColorStop(1, '#22395f');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    // reflected store light smudge
    g.fillStyle = 'rgba(255,225,160,.85)'; rr(g, 150, 98, 72, 58, 10); g.fill();
    g.fillStyle = 'rgba(255,170,90,.55)'; g.fillRect(150, 104, 72, 12);
    g.fillStyle = 'rgba(120,225,230,.55)'; g.fillRect(150, 130, 72, 10);
    g.fillStyle = 'rgba(24,42,72,.8)';
    g.beginPath(); g.moveTo(0, 230); g.lineTo(70, 165); g.lineTo(118, 205); g.lineTo(168, 178); g.lineTo(256, 240); g.lineTo(256, 256); g.lineTo(0, 256); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(230,246,255,.5)'; g.lineWidth = 5;
    g.beginPath(); g.arc(80, 60, 100, 0.3, 1.9); g.stroke();
    g.fillStyle = 'rgba(240,250,255,.45)';
    g.beginPath(); g.ellipse(86, 166, 28, 6, -0.5, 0, 7); g.fill();
  });
}

export function buildTrafficMirror(parent, x, y, z, ry = 0.35) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  parent.add(g);
  const orange = toon(0xe78d4c, { emissive: 0x7e461c, emissiveIntensity: 0.25 });
  g.add(cyl(0.33, 0.33, 0.07, toon(0xc66f37), { z: -0.04, rx: Math.PI / 2, seg: 24 }));
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.3, 28), new THREE.MeshBasicMaterial({ map: mirrorTexture(), toneMapped: false }));
  face.position.z = 0.005; g.add(face);
  g.add(torus(0.31, 0.035, orange, { z: 0.02, radialSeg: 8, tubularSeg: 28, hull: 1.05 }));
  g.add(box(0.06, 0.34, 0.06, toon(0x5d6c7c), { y: -0.44, z: -0.08 }));
  return g;
}

export function roundSignTexture(kind = 'crossing') {
  return canvasTexture(256, 256, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    if (kind === 'crossing') {
      g.fillStyle = '#2c6db4'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill();
      g.strokeStyle = '#f2f6fa'; g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.stroke();
      g.fillStyle = '#f6f9fc';
      g.beginPath(); g.moveTo(128, 62); g.lineTo(192, 192); g.lineTo(64, 192); g.closePath(); g.fill();
      // walking figure (icon)
      g.fillStyle = '#2b4e81';
      g.beginPath(); g.arc(134, 118, 11, 0, 7); g.fill();
      rr(g, 126, 130, 15, 34, 6); g.fill();
      g.save(); g.translate(126, 160); g.rotate(0.35); rr(g, -6, 0, 10, 26, 4); g.fill(); g.restore();
      g.save(); g.translate(140, 160); g.rotate(-0.38); rr(g, -4, 0, 10, 26, 4); g.fill(); g.restore();
    } else if (kind === 'parking') {
      g.fillStyle = '#22599d'; rr(g, 10, 10, W - 20, H - 20, 26); g.fill();
      g.strokeStyle = '#f3f7fb'; g.lineWidth = 9; rr(g, 22, 22, W - 44, H - 44, 20); g.stroke();
      text(g, 'P', W / 2, H / 2 + 8, { size: 170, weight: 800, color: '#f6fafc', align: 'center' });
    } else {
      g.fillStyle = '#d54a46'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill();
      g.strokeStyle = '#f7f1e8'; g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.stroke();
      g.fillStyle = '#f7f1e8'; g.fillRect(50, 112, 156, 32);
    }
  });
}

export function buildSignPlate(parent, tex, x, y, z, w, h, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
  g.add(box(w + 0.04, h + 0.04, 0.035, toon(0x8795a4), { z: -0.02 }));
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false });
  g.add(plane(w, h, m, { z: 0.002 }));
  return g;
}

export function buildAddressPlate(parent, x, y, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
  g.add(box(0.76, 0.33, 0.035, toon(0x1a3f6b), { z: -0.018 }));
  const m = new THREE.MeshBasicMaterial({ map: addressPlateTexture(), toneMapped: false });
  g.add(plane(0.72, 0.29, m, { z: 0.003 }));
  return g;
}
