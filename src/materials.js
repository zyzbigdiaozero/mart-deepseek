import * as THREE from 'three';

export const U_TIME = { value: 0 };
export const INK = 0x121d31;
export const JP_FONT = '"Yu Gothic", "Yu Gothic UI", "Meiryo", "Microsoft YaHei", "SimHei", sans-serif';

/* ------------------------------------------------------------------ */
/* Toon ramp                                                           */
/* ------------------------------------------------------------------ */
// First half = back-facing lights stay black (prevents lights bleeding through walls/roofs).
// Second half = four soft front-facing anime bands.
const ramp = new Uint8Array([0, 0, 0, 0, 96, 140, 196, 255]);
export const TOON_RAMP = new THREE.DataTexture(ramp, ramp.length, 1, THREE.RedFormat);
TOON_RAMP.minFilter = THREE.NearestFilter;
TOON_RAMP.magFilter = THREE.NearestFilter;
TOON_RAMP.generateMipmaps = false;
TOON_RAMP.needsUpdate = true;

const toonMats = new Map();
export function toon(color, opts = {}) {
  if (color === undefined) throw new Error('toon(): color is undefined');
  // Only cache plain, texture-less materials: a map identity makes recolouring/repeat unsafe to share.
  const { cache, ...rest } = opts;
  const key = (cache === false || rest.map) ? null : `T:${color}:${rest.emissive ?? 0}:${rest.emissiveIntensity ?? 1}:${rest.transparent ? 1 : 0}:${rest.opacity ?? 1}:${rest.side ?? 0}:${rest.flatShading ? 1 : 0}`;
  if (key && toonMats.has(key)) return toonMats.get(key);
  const m = new THREE.MeshToonMaterial({ color, gradientMap: TOON_RAMP, ...rest });
  if (key) toonMats.set(key, m);
  return m;
}

export function basic(color, opts = {}) {
  return new THREE.MeshBasicMaterial({ color, ...opts });
}

const hullMats = new Map();
export function hullMaterial(color = INK) {
  if (!hullMats.has(color)) {
    hullMats.set(color, new THREE.MeshBasicMaterial({
      color, side: THREE.BackSide, toneMapped: false,
    }));
  }
  return hullMats.get(color);
}

const edgeMats = new Map();
export function edgeMaterial(color = INK, opacity = 0.7) {
  const key = `${color}:${opacity}`;
  if (!edgeMats.has(key)) {
    edgeMats.set(key, new THREE.LineBasicMaterial({
      color, transparent: true, opacity, depthWrite: false, toneMapped: false,
    }));
  }
  return edgeMats.get(key);
}

export function addEdges(mesh, opts = {}) {
  const threshold = opts.threshold ?? 30;
  const geo = new THREE.EdgesGeometry(mesh.geometry, threshold);
  const lines = new THREE.LineSegments(geo, edgeMaterial(opts.edgeColor ?? INK, opts.edgeOpacity ?? 0.68));
  lines.castShadow = false;
  lines.receiveShadow = false;
  lines.raycast = () => {};
  lines.renderOrder = 2;
  mesh.add(lines);
  return lines;
}

/* ------------------------------------------------------------------ */
/* Mesh builders                                                       */
/* ------------------------------------------------------------------ */
function place(m, o) {
  m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0);
  if (o.rx) m.rotation.x = o.rx;
  if (o.ry) m.rotation.y = o.ry;
  if (o.rz) m.rotation.z = o.rz;
  if (o.scale !== undefined) {
    if (Array.isArray(o.scale)) m.scale.set(...o.scale); else m.scale.setScalar(o.scale);
  }
  m.castShadow = o.cast ?? true;
  m.receiveShadow = o.receive ?? true;
  if (o.parent) o.parent.add(m);
  return m;
}

export function mesh(geo, mat, o = {}) {
  const m = new THREE.Mesh(geo, mat);
  if (o.hull) {
    const h = new THREE.Mesh(geo, hullMaterial(o.outlineColor ?? INK));
    const s = o.hull;
    if (Array.isArray(s)) h.scale.set(...s); else h.scale.setScalar(s);
    h.castShadow = false; h.receiveShadow = false; h.raycast = () => {};
    m.add(h);
  }
  if (o.edge) addEdges(m, { threshold: o.edgeThreshold ?? 30, edgeColor: o.edgeColor, edgeOpacity: o.edgeOpacity });
  return place(m, o);
}

export function box(w, h, d, mat, o = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  if (o.edge !== false) addEdges(m, { threshold: o.edgeThreshold ?? 28, edgeColor: o.edgeColor, edgeOpacity: o.edgeOpacity ?? 0.62 });
  return place(m, o);
}

export function plane(w, h, mat, o = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.castShadow = false;
  m.receiveShadow = o.receive ?? false;
  return place(m, { ...o, cast: false, edge: false });
}

export function cyl(rTop, rBottom, h, mat, o = {}) {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, h, o.seg ?? 14, 1, o.open ?? false);
  const m = new THREE.Mesh(geo, mat);
  if (o.hull) {
    const s = o.hull;
    const hh = new THREE.Mesh(geo, hullMaterial(o.outlineColor ?? INK));
    if (Array.isArray(s)) hh.scale.set(...s); else hh.scale.setScalar(s);
    hh.castShadow = false; hh.raycast = () => {};
    m.add(hh);
  }
  if (o.edge) addEdges(m, { threshold: o.edgeThreshold ?? 40, edgeOpacity: o.edgeOpacity ?? 0.55 });
  return place(m, o);
}

export function sphere(r, mat, o = {}) {
  const geo = new THREE.SphereGeometry(r, o.seg ?? 14, o.rings ?? 10);
  return mesh(geo, mat, o);
}

export function torus(radius, tube, mat, o = {}) {
  const geo = new THREE.TorusGeometry(radius, tube, o.radialSeg ?? 7, o.tubularSeg ?? 22, o.arc ?? Math.PI * 2);
  const m = new THREE.Mesh(geo, mat);
  if (o.hull) {
    const s = o.hull;
    const hh = new THREE.Mesh(geo, hullMaterial(o.outlineColor ?? INK));
    if (Array.isArray(s)) hh.scale.set(...s); else hh.scale.setScalar(s);
    hh.castShadow = false; hh.raycast = () => {};
    m.add(hh);
  }
  return place(m, o);
}

/**
 * A round tube between two world points (used for bicycle frames, rails, wires).
 * Optionally adds an inverted-hull outline.
 */
export function tubeBetween(a, b, r, mat, o = {}) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(o.rTop ?? r, o.rBottom ?? r, len, o.seg ?? 8, 1, false);
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(va).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  if (o.hull) {
    const hs = typeof o.hull === 'number' ? [o.hull, 1.006, o.hull] : o.hull;
    const hh = new THREE.Mesh(geo, hullMaterial(o.outlineColor ?? INK));
    hh.scale.set(...hs);
    hh.castShadow = false; hh.raycast = () => {};
    m.add(hh);
  }
  m.castShadow = o.cast ?? true;
  m.receiveShadow = o.receive ?? true;
  if (o.parent) o.parent.add(m);
  return m;
}

/* ------------------------------------------------------------------ */
/* Canvas helpers                                                      */
/* ------------------------------------------------------------------ */
export function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (opts.repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  if (opts.clamp) { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; }
  return t;
}

export function repeatTexture(tex, rx, ry) {
  const t = tex.clone();
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

export function rr(g, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rad, y);
  g.arcTo(x + w, y, x + w, y + h, rad);
  g.arcTo(x + w, y + h, x, y + h, rad);
  g.arcTo(x, y + h, x, y, rad);
  g.arcTo(x, y, x + w, y, rad);
  g.closePath();
}

export function drawDrop(g, x, y, r, color) {
  g.save();
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x, y - r * 1.55);
  g.bezierCurveTo(x + r * 0.35, y - r * 0.7, x + r, y - r * 0.15, x + r, y + r * 0.35);
  g.arc(x, y + r * 0.35, r, 0, Math.PI);
  g.bezierCurveTo(x - r, y - r * 0.15, x - r * 0.35, y - r * 0.7, x, y - r * 1.55);
  g.fill();
  g.restore();
}

export function spacedText(g, text, x, y, spacing, align = 'left') {
  const chars = [...text];
  let total = 0;
  for (const ch of chars) total += g.measureText(ch).width + spacing;
  total -= spacing;
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  const oldAlign = g.textAlign;
  g.textAlign = 'left';
  for (const ch of chars) {
    g.fillText(ch, cx, y);
    cx += g.measureText(ch).width + spacing;
  }
  g.textAlign = oldAlign;
}

export function text(g, str, x, y, o = {}) {
  g.save();
  g.font = `${o.weight ?? 700} ${o.size ?? 40}px ${o.font ?? JP_FONT}`;
  g.fillStyle = o.color ?? '#ffffff';
  g.textAlign = o.align ?? 'left';
  g.textBaseline = o.baseline ?? 'middle';
  if (o.stroke) {
    g.lineWidth = o.strokeWidth ?? 6;
    g.strokeStyle = o.stroke;
    g.lineJoin = 'round';
    g.strokeText(str, x, y);
  }
  if (o.spacing) {
    spacedText(g, str, x, y, o.spacing, o.align ?? 'left');
  } else {
    g.fillText(str, x, y);
  }
  g.restore();
}

export function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Glow sprites                                                        */
/* ------------------------------------------------------------------ */
let glowTex = null;
export function glowTexture() {
  if (!glowTex) {
    glowTex = canvasTexture(256, 256, (g, W, H) => {
      const grad = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.18, 'rgba(255,255,255,.72)');
      grad.addColorStop(0.45, 'rgba(255,255,255,.22)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H);
    });
    glowTex.colorSpace = THREE.NoColorSpace;
  }
  return glowTex;
}

export function addGlow(parent, x, y, z, size, color = 0xffd9a0, opacity = 0.5) {
  const mat = new THREE.SpriteMaterial({
    map: glowTexture(), color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const s = new THREE.Sprite(mat);
  s.position.set(x, y, z);
  const sx = Array.isArray(size) ? size[0] : size;
  const sy = Array.isArray(size) ? size[1] : size;
  s.scale.set(sx, sy, 1);
  s.renderOrder = 18;
  parent.add(s);
  return s;
}

/* ------------------------------------------------------------------ */
/* Rain-on-glass overlay material                                      */
/* ------------------------------------------------------------------ */
export function glassRainMaterial(opts = {}) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: {
      uTime: U_TIME,
      uOpacity: { value: opts.opacity ?? 1.0 },
      uCols: { value: opts.cols ?? 5.0 },
      uTint: { value: new THREE.Color(opts.tint ?? 0xb9dcff) },
      uFlip: { value: opts.flip ? -1.0 : 1.0 },
    },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec2 vUv;
      uniform float uTime, uOpacity, uCols, uFlip;
      uniform vec3 uTint;
      float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453123); }
      void main() {
        vec2 uv = vUv;
        float alpha = 0.035;
        // soft diagonal reflections of the night sky
        float band = abs(fract(uv.x * 0.82 + uv.y * 0.34 + 0.18) - 0.5);
        alpha += smoothstep(0.18, 0.0, band) * 0.055;
        float band2 = abs(fract(uv.x * 1.35 - uv.y * 0.25 + 0.62) - 0.5);
        alpha += smoothstep(0.09, 0.0, band2) * 0.035;

        // beaded droplets resting on the pane
        vec2 grid = vec2(uv.x * 14.0, uv.y * 10.0);
        vec2 id = floor(grid);
        vec2 f = fract(grid) - 0.5;
        float rnd = hash(id.x * 3.17 + id.y * 17.13);
        float rad = 0.08 + 0.14 * hash(id.x * 7.9 + id.y * 2.3);
        float bead = smoothstep(rad, rad * 0.45, length(f * vec2(1.0, 0.82))) * step(0.58, rnd);
        alpha += bead * 0.22;

        // columns of running droplets
        float colF = uv.x * uCols * uFlip;
        float ci = floor(colF);
        float cx = fract(colF) - 0.5;
        float h = hash(ci + 1.37);
        float h2 = hash(ci * 2.71 + 5.13);
        float speed = 0.036 + 0.095 * h2;
        float yy = uv.y * 1.45 + uTime * speed + h * 4.0;
        float cyc = fract(yy);
        float wob = sin(uv.y * 16.0 + h * 6.283) * 0.045 + sin(uv.y * 41.0 + ci) * 0.018;
        float sw = 0.032 + 0.04 * h2;
        float sx = smoothstep(sw, 0.0, abs(cx - wob));
        float along = smoothstep(0.0, 0.09, cyc) * smoothstep(0.72, 0.12, cyc);
        float gate = step(0.24, h);
        float streak = sx * along * gate;
        float head = smoothstep(0.055, 0.0, cyc) * smoothstep(sw * 1.7, 0.0, abs(cx - wob)) * gate;
        alpha += streak * 0.27 + head * 0.28;

        vec3 col = mix(uTint, vec3(1.0), clamp(head * 0.8 + bead * 0.6, 0.0, 1.0));
        gl_FragColor = vec4(col, clamp(alpha * uOpacity, 0.0, 0.85));
        #include <colorspace_fragment>
      }
    `,
  });
}

/* ------------------------------------------------------------------ */
/* Instanced product stock                                             */
/* ------------------------------------------------------------------ */
export class Stock {
  constructor() {
    this.boxes = new Map();
    this.cyls = new Map();
  }

  addBox(x, y, z, sx, sy, sz, color, rotY = 0, glow = 0.16) {
    const key = `${color}|${glow}`;
    if (!this.boxes.has(key)) this.boxes.set(key, { color, glow, items: [] });
    this.boxes.get(key).items.push([x, y, z, sx, sy, sz, rotY]);
  }

  addCyl(x, y, z, r, h, color, glow = 0.16) {
    const key = `${color}|${glow}`;
    if (!this.cyls.has(key)) this.cyls.set(key, { color, glow, items: [] });
    this.cyls.get(key).items.push([x, y, z, r, h]);
  }

  build(parent) {
    const dummy = new THREE.Object3D();
    for (const { color, glow, items } of this.boxes.values()) {
      const mat = toon(color, { emissive: color, emissiveIntensity: glow, cache: false });
      const geo = new THREE.BoxGeometry(1, 1, 1);
      const inst = new THREE.InstancedMesh(geo, mat, items.length);
      items.forEach((it, i) => {
        dummy.position.set(it[0], it[1], it[2]);
        dummy.rotation.set(0, it[6] || 0, 0);
        dummy.scale.set(it[3], it[4], it[5]);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      inst.castShadow = false;
      inst.receiveShadow = true;
      inst.frustumCulled = false;
      parent.add(inst);
    }
    for (const { color, glow, items } of this.cyls.values()) {
      const mat = toon(color, { emissive: color, emissiveIntensity: glow, cache: false });
      const geo = new THREE.CylinderGeometry(0.5, 0.5, 1, 10, 1);
      const inst = new THREE.InstancedMesh(geo, mat, items.length);
      items.forEach((it, i) => {
        dummy.position.set(it[0], it[1], it[2]);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(it[3] * 2, it[4], it[3] * 2);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      inst.castShadow = false;
      inst.receiveShadow = true;
      inst.frustumCulled = false;
      parent.add(inst);
    }
  }
}

/** PlaneGeometry with a UV window into an atlas (col,row from top-left). */
export function atlasPlaneGeometry(w, h, cols, rows, col, row) {
  const geo = new THREE.PlaneGeometry(w, h);
  const uv = geo.attributes.uv;
  const u0 = col / cols, u1 = (col + 1) / cols;
  const vTop = 1 - row / rows, vBot = 1 - (row + 1) / rows;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), vBot + uv.getY(i) * (vTop - vBot));
  }
  uv.needsUpdate = true;
  return geo;
}
