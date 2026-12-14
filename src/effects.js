import * as THREE from 'three';
import { U_TIME, canvasTexture, mulberry, addGlow } from './materials.js';
import { PUDDLES, HALF, WALK_Y, CORNER, STORE, NEIGHBOR } from './layout.js';

/* ================================================================== */
/* Sky dome                                                            */
/* ================================================================== */
export function buildSky(scene) {
  const geo = new THREE.SphereGeometry(140, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 low = vec3(0.020, 0.036, 0.070);
        vec3 horizon = vec3(0.047, 0.090, 0.145);
        vec3 top = vec3(0.010, 0.020, 0.048);
        vec3 col = mix(low, horizon, smoothstep(0.32, 0.52, h));
        col = mix(col, top, smoothstep(0.52, 0.94, h));
        // aurora-like soft colour pools on the horizon (kept dark so the night stays night)
        float teal = pow(max(dot(d, normalize(vec3(-0.55, 0.10, 0.82))), 0.0), 3.6);
        col += vec3(0.025, 0.10, 0.125) * teal * 0.55;
        float pink = pow(max(dot(d, normalize(vec3(0.65, 0.06, 0.72))), 0.0), 3.8);
        col += vec3(0.11, 0.038, 0.085) * pink * 0.45;
        float violet = pow(max(dot(d, normalize(vec3(0.15, 0.22, -0.95))), 0.0), 4.4);
        col += vec3(0.055, 0.04, 0.12) * violet * 0.5;
        float horizonGlow = exp(-pow((d.y - 0.01) * 6.0, 2.0));
        col += vec3(0.032, 0.058, 0.095) * horizonGlow * 0.6;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const dome = new THREE.Mesh(geo, mat);
  dome.frustumCulled = false;
  dome.renderOrder = -100;
  dome.name = 'sky';
  scene.add(dome);
  return dome;
}

/* ================================================================== */
/* Small helpers                                                       */
/* ================================================================== */
function isSheltered(x, z) {
  // store + canopy + forecourt under the awning
  if (x > -4.74 && x < 2.54 && z > -6.55 && z < 1.86) return true;
  // old shop + its roof and shallow awning
  if (x > -9.2 && x < -5.6 && z > -6.86 && z < 1.68) return true;
  return false;
}

export function groundYAt(x, z) {
  if (x < -HALF || x > HALF || z < -HALF || z > HALF) return null;
  // far-side sidewalk strip
  if (x >= 8.36 && z <= 2.8) return 0.122;
  if (x <= CORNER.x && z <= CORNER.z) {
    if (x > STORE.x0 && x < STORE.x1 && z > STORE.z0 && z < STORE.z1) return null;
    if (x > NEIGHBOR.x0 && x < NEIGHBOR.x1 && z > NEIGHBOR.z0 && z < NEIGHBOR.z1) return null;
    return WALK_Y + 0.004;
  }
  return 0.012;
}

function hexRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

/* ================================================================== */
/* Ripple field (single draw call, instanced-like quads)               */
/* ================================================================== */
class RippleField {
  constructor(scene, count = 128) {
    this.count = count;
    this.states = Array.from({ length: count }, () => ({
      active: false, start: 0, life: 1, x: 0, y: 0, z: 0, r1: 0.2, strength: 0.4, variant: 0,
    }));
    this.cursor = 0;
    this.centers = new Float32Array(count * 4 * 3);
    this.params = new Float32Array(count * 4 * 3);
    const corners = new Float32Array(count * 4 * 2);
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const idx = new Uint16Array(count * 6);
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < 4; j++) {
        corners[(i * 4 + j) * 2] = c[j][0];
        corners[(i * 4 + j) * 2 + 1] = c[j][1];
        this.centers[(i * 4 + j) * 3 + 1] = -100;
      }
      idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('aCorner', new THREE.BufferAttribute(corners, 2));
    geo.setAttribute('aCenter', new THREE.BufferAttribute(this.centers, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aParams', new THREE.BufferAttribute(this.params, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 40);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: /* glsl */`
        attribute vec2 aCorner;
        attribute vec3 aCenter;
        attribute vec3 aParams;
        varying vec2 vUv;
        varying float vOpacity;
        varying float vVariant;
        void main() {
          vUv = aCorner;
          vOpacity = aParams.y;
          vVariant = aParams.z;
          vec3 p = aCenter + vec3(aCorner.x * aParams.x, 0.0, aCorner.y * aParams.x);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */`
        precision highp float;
        varying vec2 vUv;
        varying float vOpacity;
        varying float vVariant;
        void main() {
          float r = length(vUv);
          float ring = smoothstep(0.80, 0.93, r) * smoothstep(1.025, 0.94, r);
          float ring2 = 0.0;
          if (vVariant > 0.5) {
            ring2 = smoothstep(0.44, 0.52, r) * smoothstep(0.61, 0.54, r) * 0.5;
          } else {
            ring2 = smoothstep(0.30, 0.38, r) * smoothstep(0.46, 0.39, r) * 0.28;
          }
          float a = (ring + ring2) * vOpacity;
          if (a < 0.004) discard;
          vec3 col = mix(vec3(0.34, 0.60, 0.95), vec3(0.82, 0.94, 1.0), smoothstep(0.84, 0.99, r));
          gl_FragColor = vec4(col, a);
        }
      `,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 8;
    this.mesh.raycast = () => {};
    scene.add(this.mesh);
    this.geo = geo;
  }

  spawn(x, y, z, r1, life, strength, variant, t) {
    const s = this.states[this.cursor];
    s.active = true; s.start = t; s.life = life; s.x = x; s.y = y; s.z = z; s.r1 = r1; s.strength = strength; s.variant = variant;
    this.cursor = (this.cursor + 1) % this.count;
  }

  update(t) {
    const C = this.centers, P = this.params;
    for (let i = 0; i < this.count; i++) {
      const s = this.states[i];
      let radius = 0, opacity = 0;
      if (s.active) {
        const age = (t - s.start) / s.life;
        if (age >= 1) s.active = false;
        else if (age >= 0) {
          const ease = 1 - Math.pow(1 - age, 2.3);
          radius = s.r1 * (0.12 + 0.88 * ease);
          opacity = s.strength * Math.pow(1 - age, 1.55);
        }
      }
      for (let j = 0; j < 4; j++) {
        const vi = i * 4 + j;
        C[vi * 3] = s.x; C[vi * 3 + 1] = s.active ? s.y : -100; C[vi * 3 + 2] = s.z;
        P[vi * 3] = radius; P[vi * 3 + 1] = opacity; P[vi * 3 + 2] = s.variant;
      }
    }
    this.geo.attributes.aCenter.needsUpdate = true;
    this.geo.attributes.aParams.needsUpdate = true;
  }
}

/* ================================================================== */
/* Weather: rain, eave drips, ripples                                  */
/* ================================================================== */
export function buildWeather(scene) {
  const rnd = mulberry(20261214);
  const ripples = new RippleField(scene, 136);

  // ----------------------------- rain -----------------------------
  const RAIN_COUNT = 2400, RAIN_H = 12.5;
  const rPos = new Float32Array(RAIN_COUNT * 3);
  const rPhase = new Float32Array(RAIN_COUNT);
  const rSpeed = new Float32Array(RAIN_COUNT);
  const rSize = new Float32Array(RAIN_COUNT);
  let made = 0, guard = 0;
  while (made < RAIN_COUNT && guard < RAIN_COUNT * 20) {
    guard++;
    const x = (rnd() * 2 - 1) * 10.3;
    const z = (rnd() * 2 - 1) * 10.3;
    if (isSheltered(x, z)) continue;
    rPos[made * 3] = x; rPos[made * 3 + 1] = 0; rPos[made * 3 + 2] = z;
    rPhase[made] = rnd();
    rSpeed[made] = 9.2 + rnd() * 4.2;
    rSize[made] = 0.55 + rnd() * 0.65;
    made++;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  rainGeo.setAttribute('aPhase', new THREE.BufferAttribute(rPhase, 1));
  rainGeo.setAttribute('aSpeed', new THREE.BufferAttribute(rSpeed, 1));
  rainGeo.setAttribute('aSize', new THREE.BufferAttribute(rSize, 1));
  rainGeo.setDrawRange(0, made);
  rainGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 6, 0), 30);
  const rainMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, toneMapped: false,
    uniforms: {
      uTime: { value: 0 },
      uHeight: { value: RAIN_H },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uWind: { value: 0.026 },
    },
    vertexShader: /* glsl */`
      attribute float aPhase;
      attribute float aSpeed;
      attribute float aSize;
      uniform float uTime, uHeight, uPixelRatio, uWind;
      varying float vAlpha;
      varying float vTint;
      void main() {
        float tt = fract(aPhase + uTime * aSpeed / uHeight);
        float y = uHeight * (1.0 - tt);
        vec3 p = vec3(position.x + (uHeight - y) * uWind, y, position.z + (uHeight - y) * 0.012);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(4.0, -mv.z);
        gl_PointSize = clamp(uPixelRatio * aSize * 320.0 / dist, 3.4, 22.0);
        vAlpha = clamp(1.14 - dist / 52.0, 0.15, 0.68);
        vTint = aPhase;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying float vAlpha;
      varying float vTint;
      void main() {
        vec2 c = gl_PointCoord;
        float dx = abs(c.x - 0.5);
        float width = smoothstep(0.085, 0.012, dx);
        float along = smoothstep(0.0, 0.10, c.y) * smoothstep(1.0, 0.50, c.y);
        // bright leading end at the bottom of the streak
        float head = smoothstep(0.72, 1.0, c.y) * 0.25;
        float a = width * along * vAlpha * (0.42 + head);
        if (a < 0.004) discard;
        vec3 col = mix(vec3(0.52, 0.72, 1.0), vec3(0.84, 0.93, 1.0), c.y);
        gl_FragColor = vec4(col, a);
      }
    `,
  });
  const rain = new THREE.Points(rainGeo, rainMat);
  rain.frustumCulled = false;
  rain.renderOrder = 14;
  rain.name = 'rain';
  scene.add(rain);

  // ----------------------------- eave drips -----------------------------
  const drips = [];
  const pushDrip = (x, z, y0, y1) => {
    drips.push({
      x, z, y0, y1,
      wait: 0.2 + rnd() * 2.3,
      falling: rnd() < 0.32,
      u: rnd(),
      fall: 0.58 + rnd() * 0.12,
    });
  };
  for (let x = -4.48; x <= 2.28; x += 0.27) pushDrip(x, 1.805, 2.47, WALK_Y + 0.006);
  for (let z = -6.15; z <= 1.56; z += 0.29) pushDrip(2.52, z, 2.47, WALK_Y + 0.006);
  for (let x = -8.75; x <= -7.2; x += 0.36) pushDrip(x, 1.52, 2.13, WALK_Y + 0.006);

  const dPos = new Float32Array(drips.length * 3);
  for (let i = 0; i < drips.length; i++) { dPos[i * 3 + 1] = -100; }
  const dripGeo = new THREE.BufferGeometry();
  dripGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3).setUsage(THREE.DynamicDrawUsage));
  dripGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 30);
  const dripMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    uniforms: { uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) } },
    vertexShader: /* glsl */`
      uniform float uPixelRatio;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(3.0, -mv.z);
        gl_PointSize = clamp(uPixelRatio * 260.0 / dist, 3.0, 13.0);
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      void main() {
        vec2 c = gl_PointCoord;
        float dx = abs(c.x - 0.5);
        float width = smoothstep(0.18, 0.03, dx);
        float along = smoothstep(0.0, 0.15, c.y) * smoothstep(1.0, 0.35, c.y);
        float a = width * along * 0.9;
        if (a < 0.01) discard;
        gl_FragColor = vec4(0.78, 0.92, 1.0, a);
      }
    `,
  });
  const dripPoints = new THREE.Points(dripGeo, dripMat);
  dripPoints.frustumCulled = false;
  dripPoints.renderOrder = 15;
  scene.add(dripPoints);

  // ----------------------------- update -----------------------------
  let splashAcc = 0, puddleAcc = 0;
  const roadPuddles = PUDDLES.filter(([x, z]) => (x > CORNER.x || z > CORNER.z));

  function spawnSplash() {
    for (let k = 0; k < 8; k++) {
      const x = (rnd() * 2 - 1) * 8.75, z = (rnd() * 2 - 1) * 8.75;
      if (isSheltered(x, z)) continue;
      const gy = groundYAt(x, z);
      if (gy === null) continue;
      // keep random ground splashes mostly out of the busy alley sheds
      const onWalk = x <= CORNER.x && z <= CORNER.z;
      const y = onWalk ? WALK_Y + 0.016 : gy + 0.009;
      ripples.spawn(x, y, z, 0.11 + rnd() * 0.12, 0.42 + rnd() * 0.3, 0.34 + rnd() * 0.22, rnd() > 0.72 ? 1 : 0, now);
      return;
    }
  }

  function spawnPuddleRipple() {
    const p = roadPuddles[Math.floor(rnd() * roadPuddles.length)];
    if (!p) return;
    const [px, pz, sx, sz, rot] = p;
    const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * 0.62;
    const lx = Math.cos(a) * rr * sx, lz = Math.sin(a) * rr * sz;
    const x = px + lx * Math.cos(rot) - lz * Math.sin(rot);
    const z = pz + lx * Math.sin(rot) + lz * Math.cos(rot);
    const onWalk = px <= CORNER.x && pz <= CORNER.z;
    const y = onWalk ? WALK_Y + 0.02 : 0.027;
    ripples.spawn(x, y, z, 0.17 + rnd() * 0.18, 0.85 + rnd() * 0.55, 0.38 + rnd() * 0.2, 1, now);
  }

  let now = 0;
  function update(t, dt) {
    now = t;
    U_TIME.value = t;
    rainMat.uniforms.uTime.value = t;

    // drips
    for (let i = 0; i < drips.length; i++) {
      const d = drips[i];
      if (!d.falling) {
        d.wait -= dt;
        if (d.wait <= 0) { d.falling = true; d.u = 0; d.fall = 0.56 + rnd() * 0.14; }
      } else {
        d.u += dt / d.fall;
        if (d.u >= 1) {
          d.falling = false; d.wait = 0.18 + rnd() * 2.4;
          ripples.spawn(d.x, d.y1 + 0.013, d.z, 0.14 + rnd() * 0.07, 0.55 + rnd() * 0.22, 0.55 + rnd() * 0.15, 0, t);
        }
      }
      if (d.falling) {
        const h = d.y0 - d.y1;
        dPos[i * 3] = d.x; dPos[i * 3 + 1] = d.y0 - h * d.u * d.u; dPos[i * 3 + 2] = d.z;
      } else {
        dPos[i * 3] = 0; dPos[i * 3 + 1] = -100; dPos[i * 3 + 2] = 0;
      }
    }
    dripGeo.attributes.position.needsUpdate = true;

    // rain splashes on the ground
    splashAcc += dt * 11.0;
    let safety = 0;
    while (splashAcc >= 1 && safety < 8) { splashAcc -= 1; spawnSplash(); safety++; }
    if (safety >= 8) splashAcc = 0;
    // steady ripples in puddles
    puddleAcc += dt * 1.05 * roadPuddles.length;
    safety = 0;
    while (puddleAcc >= 1 && safety < 8) { puddleAcc -= 1; spawnPuddleRipple(); safety++; }
    if (safety >= 8) puddleAcc = 0;

    ripples.update(t);
  }

  return { rain, rainMat, drips, dripPoints, ripples, update, updatePixelRatio(pr) { rainMat.uniforms.uPixelRatio.value = pr; dripMat.uniforms.uPixelRatio.value = pr; } };
}

/* ================================================================== */
/* Wet light streaks + puddle sheen                                    */
/* ================================================================== */
function streakTexture(colors, seed) {
  return canvasTexture(192, 512, (g, W, H) => {
    const rng = mulberry(seed * 131 + 7);
    g.clearRect(0, 0, W, H);
    const n = colors.length;
    colors.forEach((hex, i) => {
      const [r, gg, b] = hexRgb(hex);
      const cx = W * ((i + 0.5) / n) + (rng() - 0.5) * (W / n) * 0.35;
      const bw = (W / n) * (0.30 + 0.38 * rng());
      const gx = g.createLinearGradient(cx - bw, 0, cx + bw, 0);
      gx.addColorStop(0.0, `rgba(${r},${gg},${b},0)`);
      gx.addColorStop(0.30, `rgba(${r},${gg},${b},0.40)`);
      gx.addColorStop(0.50, `rgba(${r},${gg},${b},1)`);
      gx.addColorStop(0.70, `rgba(${r},${gg},${b},0.40)`);
      gx.addColorStop(1.0, `rgba(${r},${gg},${b},0)`);
      g.fillStyle = gx;
      for (let y = 0; y < H; y += 2.2) {
        const u = y / H;
        const fade = Math.pow(1 - u, 1.25) * Math.min(1, u * 16 + 0.04);
        const wob = Math.sin(y * 0.04 + i * 2.1 + seed) * bw * 0.24 + Math.sin(y * 0.11 + i) * bw * 0.08;
        const broken = 0.55 + 0.45 * Math.sin(y * 0.105 + i * 1.9 + seed * 2.7);
        const gap = Math.sin(y * 0.32 + i * 3.7 + seed * 1.3) > -0.75 ? 1 : 0.3;
        g.globalAlpha = fade * broken * gap * (0.78 + 0.22 * rng());
        g.fillRect(cx - bw + wob, y, bw * 2 * (0.82 + 0.18 * Math.sin(y * 0.07 + i * 1.3)), 2.6);
      }
    });
    g.globalAlpha = 1;
  });
}

export function buildWetLook(scene) {
  const g = new THREE.Group(); g.name = 'wet-look'; scene.add(g);
  const streakMats = [];

  function addStreak(opts) {
    const { width, length, x, z, rot = 0, opacity = 0.3, colors, seed = 1, y = 0.020, tint = false } = opts;
    const tex = streakTexture(colors, seed);
    const mat = new THREE.MeshBasicMaterial({
      map: tex, transparent: true, opacity, blending: THREE.AdditiveBlending,
      depthWrite: false, toneMapped: false,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(width, length), mat);
    m.rotation.x = -Math.PI / 2; m.rotation.z = rot;
    m.position.set(x, y, z);
    m.renderOrder = 5; m.raycast = () => {};
    g.add(m);
    const rec = { mat, base: opacity, phase: seed * 1.37 + x * 0.3 + z * 0.2, mesh: m };
    streakMats.push(rec);
    return rec;
  }

  // long warm/cool reflections from the storefront across the front road
  addStreak({ width: 6.5, length: 5.1, x: -1.2, z: 5.74, colors: ['#ffce8d', '#ffdca8', '#59c6c6', '#ffe7bd', '#79dce0'], seed: 3, opacity: 0.4 });
  addStreak({ width: 1.7, length: 3.8, x: -7.55, z: 5.08, colors: ['#9fe9ff', '#ffcf8b', '#7ddfff', '#ffb56d'], seed: 8, opacity: 0.24 });
  addStreak({ width: 1.0, length: 4.0, x: 3.56, z: 5.32, colors: ['#d5e8ff', '#9ec7ff', '#eef6ff'], seed: 5, opacity: 0.3 });
  // right-hand storefront / window reflections stretching east across the right road
  addStreak({ width: 4.9, length: 4.6, x: 5.45, z: -1.85, rot: Math.PI / 2, colors: ['#ffcf8d', '#5dc9c7', '#ffe2b6', '#57b9df'], seed: 11, opacity: 0.34 });
  addStreak({ width: 2.1, length: 3.4, x: 5.1, z: -4.8, rot: Math.PI / 2, colors: ['#ffdb9f', '#8ae4e4'], seed: 15, opacity: 0.2 });
  addStreak({ width: 1.3, length: 2.8, x: 4.95, z: 0.2, rot: Math.PI / 2, colors: ['#ffd7a0', '#ffb36a'], seed: 18, opacity: 0.2 });
  // small colour accents at the parked corner + the pink OPEN neon reflection
  addStreak({ width: 0.8, length: 2.0, x: -6.6, z: 5.6, rot: Math.PI / 2, colors: ['#ffbd76', '#ffd596'], seed: 17, opacity: 0.16 });
  addStreak({ width: 0.5, length: 2.7, x: -3.8, z: 4.4, colors: ['#ff7fb5', '#ff9ac7', '#73e4ee'], seed: 9, opacity: 0.28 });
  // traffic signal reflection (white streaks tinted dynamically)
  const signalStreak = addStreak({ width: 0.55, length: 1.9, x: 6.86, z: -6.2, rot: 0, colors: ['#ffffff', '#ffffff', '#ffffff'], seed: 21, opacity: 0.36, tint: true });

  // puddle rim sheen
  const sheenTex = canvasTexture(256, 256, (cg, W, H) => {
    cg.clearRect(0, 0, W, H);
    const grd = cg.createRadialGradient(128, 128, 10, 128, 128, 122);
    grd.addColorStop(0.0, 'rgba(46,104,170,0.10)');
    grd.addColorStop(0.62, 'rgba(50,112,180,0.07)');
    grd.addColorStop(0.80, 'rgba(130,192,244,0.09)');
    grd.addColorStop(0.88, 'rgba(186,228,255,0.20)');
    grd.addColorStop(0.94, 'rgba(150,205,250,0.06)');
    grd.addColorStop(1.0, 'rgba(150,205,250,0)');
    cg.fillStyle = grd; cg.fillRect(0, 0, W, H);
  });
  PUDDLES.forEach(([px, pz, sx, sz, rot]) => {
    const onWalk = px <= CORNER.x && pz <= CORNER.z;
    const mat = new THREE.MeshBasicMaterial({
      map: sheenTex, transparent: true, opacity: onWalk ? 0.62 : 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(sx * 2.12, sz * 2.12), mat);
    m.rotation.x = -Math.PI / 2; m.rotation.z = rot;
    m.position.set(px, onWalk ? WALK_Y + 0.011 : 0.013, pz);
    m.renderOrder = 2; m.raycast = () => {};
    g.add(m);
  });

  function update(t) {
    for (const r of streakMats) {
      r.mat.opacity = r.base * (0.93 + 0.075 * Math.sin(t * 1.25 + r.phase) + 0.035 * Math.sin(t * 4.7 + r.phase * 2.1));
    }
  }

  return { group: g, update, streakMats, signalStreak };
}
