import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Stock } from './materials.js';
import { STORE, WALK_Y } from './layout.js';
import { buildStore } from './store.js';
import { buildNeighbor, buildRooftop } from './neighbor.js';
import { buildGround, buildStreetFurniture, animateSignal } from './street.js';
import { buildSky, buildWeather, buildWetLook } from './effects.js';
import { mergeStaticEdges, mergeStaticMeshes } from './optimize.js';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.03;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x060b16);

const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.1, 320);
const TARGET = new THREE.Vector3(-0.25, 0.95, 0.05);
const BASE_OFFSET = new THREE.Vector3(16.2, 12.7, 18.4);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(TARGET);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.rotateSpeed = 0.68;
controls.zoomSpeed = 0.85;
controls.enablePan = false;
controls.minDistance = 8.5;
controls.maxDistance = 96;
controls.minPolarAngle = 0.22;
controls.maxPolarAngle = Math.PI * 0.486;
let userInteracted = false;
controls.addEventListener('start', () => { userInteracted = true; });

// Key silhouette points used to frame the model so the whole square base (and tall poles) stay in view.
const FRAME_POINTS = (() => {
  const pts = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    pts.push(new THREE.Vector3(sx * 9.33, 0.02, sz * 9.33));
    pts.push(new THREE.Vector3(sx * 9.33, -0.96, sz * 9.33));
  }
  const extras = [
    [2.35, 5.98, 2.22], [-7.85, 5.70, 2.45], [8.69, 5.68, -3.5], [8.64, 4.62, -7.15],
    [-4.05, 5.30, -5.8], [-7.4, 3.9, 1.2], [-4.75, 3.85, 1.1], [2.55, 3.85, 1.85], [1.9, 3.9, -6.55],
    [3.68, 5.15, 3.25], [-9.1, 3.84, -2.8], [2.52, 3.05, -7.15],
  ];
  for (const p of extras) pts.push(new THREE.Vector3(...p));
  return pts;
})();

function fitInitialCamera() {
  const w = window.innerWidth, h = window.innerHeight;
  const aspect = w / h;
  camera.clearViewOffset();
  camera.aspect = aspect;
  // Portrait phones: a higher bird's-eye angle keeps the whole square base visible and makes it feel like a proper model.
  const portrait = aspect < 0.9;
  const fov = aspect < 1.1 ? 36 + (1.1 - Math.min(aspect, 1.1)) * 10 : 32;
  camera.fov = fov;
  camera.updateProjectionMatrix();
  const dir = (portrait ? new THREE.Vector3(10.8, 19.0, 12.3) : BASE_OFFSET).clone().normalize();
  const marginX = 0.955, marginY = 0.935;
  let dist = 27;
  const p = new THREE.Vector3();
  const measure = () => {
    camera.position.copy(TARGET).addScaledVector(dir, dist);
    camera.lookAt(TARGET);
    camera.updateMatrixWorld(true);
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const q of FRAME_POINTS) {
      p.copy(q).project(camera);
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
    }
    return { minX, maxX, minY, maxY };
  };
  // The orbit pivot stays at the model's centre; a projection view offset centres the framed image instead of moving the pivot.
  let b = measure();
  for (let iter = 0; iter < 16; iter++) {
    const bw = b.maxX - b.minX, bh = b.maxY - b.minY;
    const need = Math.max(bw / (2 * marginX), bh / (2 * marginY));
    if (Math.abs(need - 1) < 0.002) break;
    dist *= Math.max(0.6, Math.min(1.6, Math.pow(need, 0.95)));
    b = measure();
  }
  const cx = (b.minX + b.maxX) * 0.5, cy = (b.minY + b.maxY) * 0.5;
  camera.setViewOffset(w, h, cx * w * 0.5, -cy * h * 0.5, w, h);
  camera.updateProjectionMatrix();
  controls.target.copy(TARGET);
  controls.maxDistance = Math.max(46, dist * 1.4);
  controls.update();
}
fitInitialCamera();

/* ------------------------------------------------------------------ */
/* Scene construction                                                  */
/* ------------------------------------------------------------------ */
const sky = buildSky(scene);

const stock = new Stock();
const storeRefs = buildStore(scene, stock);
stock.build(scene);
buildGround(scene);
const neighborRefs = buildNeighbor(scene);
const streetRefs = buildStreetFurniture(scene);
buildRooftop(scene);
const wet = buildWetLook(scene);
const weather = buildWeather(scene);

// collapse static outlines + opaque meshes into a handful of draw calls (important for smooth orbiting)
const edgeStats = mergeStaticEdges(scene);
const meshStats = mergeStaticMeshes(scene);

/* ------------------------------------------------------------------ */
/* Lighting                                                            */
/* ------------------------------------------------------------------ */
const hemi = new THREE.HemisphereLight(0x9fc3ff, 0x1a2236, 0.62);
scene.add(hemi);

const moon = new THREE.DirectionalLight(0xb6d0ff, 1.3);
moon.position.set(-10, 18, 13);
moon.target.position.set(-0.5, 0, 0);
moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
moon.shadow.camera.left = -12.5; moon.shadow.camera.right = 12.5;
moon.shadow.camera.top = 12.5; moon.shadow.camera.bottom = -12.5;
moon.shadow.camera.near = 1; moon.shadow.camera.far = 48;
moon.shadow.bias = -0.00045;
moon.shadow.normalBias = 0.035;
scene.add(moon, moon.target);

// cool rim light from the opposite side for crisp anime silhouettes
const rim = new THREE.DirectionalLight(0x7fb6ff, 0.36);
rim.position.set(12, 7, -10);
rim.target.position.set(0, 1, 0);
scene.add(rim, rim.target);

function point(color, intensity, distance, x, y, z, decay = 2) {
  const l = new THREE.PointLight(color, intensity, distance, decay);
  l.position.set(x, y, z);
  scene.add(l);
  return l;
}

// warm interior rooms
point(0xffcc94, 22, 10.5, -1.1, 2.48, -2.35);
point(0xffd8a8, 10.5, 7.0, -2.9, 2.35, -1.2);
point(0xffb979, 9.5, 6.0, 0.55, 2.28, -1.45);
point(0xfff0d2, 9, 6.0, -2.45, 2.15, -5.0);
// under-canopy warm pools
point(0xffc382, 6.5, 4.6, -1.25, 2.18, 1.45);
point(0xffc382, 4.5, 4.2, 2.02, 2.18, -3.0);
// old shop wall lantern + alley lantern + alley service lamp
point(0xffb46b, 8.5, 4.8, neighborRefs.wallLamp.x, neighborRefs.wallLamp.y, neighborRefs.wallLamp.z);
point(0xff8552, 8.5, 4.8, neighborRefs.lantern.x, neighborRefs.lantern.y + 0.1, neighborRefs.lantern.z);
point(0xffc27b, 7.5, 4.2, streetRefs.yard.alleyServiceLamp.x, streetRefs.yard.alleyServiceLamp.y, streetRefs.yard.alleyServiceLamp.z);

// street lamp spot
const lamp = new THREE.SpotLight(0xcfe3ff, 85, 19, Math.PI * 0.27, 0.8, 2);
lamp.position.copy(streetRefs.lampPos);
lamp.target.position.set(3.15, 0.1, 3.25);
lamp.castShadow = false;
scene.add(lamp, lamp.target);

/* ------------------------------------------------------------------ */
/* Animation                                                           */
/* ------------------------------------------------------------------ */
const params = new URLSearchParams(window.location.search);
const startT = Number.isFinite(parseFloat(params.get('t'))) ? parseFloat(params.get('t')) : 0;
const freeze = params.has('freeze');
let elapsed = startT;
let lastMs = performance.now();
let frameCount = 0;
let paused = false;

window.__diorama = {
  scene, camera, controls, renderer, storeRefs, streetRefs, weather, wet, neighborRefs, moon, lamp, sky,
  setTime: (t) => { elapsed = t; },
  setPaused: (p) => { paused = !!p; lastMs = performance.now(); },
  stats: { edgeStats, meshStats },
};

function updateWorld(t, adv) {
  storeRefs.anim(t);
  const signal = animateSignal(streetRefs, t);
  if (signal) {
    wet.signalStreak.mat.color.setHex(signal.color);
  }
  // vending machine light breathes very slightly
  const vf = 0.985 + 0.012 * Math.sin(t * 2.3) + 0.006 * Math.sin(t * 11.7);
  streetRefs.vending.frontMat.color.setScalar(vf);
  if (streetRefs.vending.light) streetRefs.vending.light.intensity = 10 * (0.96 + 0.04 * vf);

  weather.update(t, adv);
  wet.update(t);
  controls.update();
  renderer.render(scene, camera);
}

function animate(nowMs) {
  const dtRaw = (nowMs - lastMs) / 1000;
  lastMs = nowMs;
  const dt = Math.min(0.05, Math.max(0.0001, dtRaw));
  const adv = (!freeze && !paused) ? dt : 0;
  elapsed += adv;
  updateWorld(elapsed, adv);

  frameCount++;
  if (frameCount === 2) window.__READY__ = true;
  requestAnimationFrame(animate);
}

// Deterministic single-step render used by the offline making-of capture tools (not exposed in the UI).
window.__diorama.step = (dt) => {
  elapsed += dt;
  updateWorld(elapsed, dt);
};

/* ------------------------------------------------------------------ */
/* Resize                                                              */
/* ------------------------------------------------------------------ */
window.addEventListener('resize', () => {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  weather.updatePixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  if (!userInteracted) {
    fitInitialCamera();
  } else {
    camera.clearViewOffset();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
});

// grab cursor without any UI elements
renderer.domElement.addEventListener('pointerdown', () => { renderer.domElement.classList.add('grabbing'); });
window.addEventListener('pointerup', () => { renderer.domElement.classList.remove('grabbing'); });
renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

requestAnimationFrame(animate);
