import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function hasDynamicAncestor(obj, root) {
  let p = obj;
  while (p && p !== root) {
    if (p.userData && p.userData.dynamic) return true;
    p = p.parent;
  }
  return false;
}

/**
 * Collapse every static outline LineSegments into one draw call per material.
 * Must run after the scene is assembled and before the first render.
 */
export function mergeStaticEdges(scene) {
  scene.updateMatrixWorld(true);
  const lines = [];
  scene.traverse((o) => {
    if (!o.isLineSegments) return;
    if (o.userData && o.userData.noMerge) return;
    if (hasDynamicAncestor(o, scene)) return;
    if (!(o.material && (o.material.isLineBasicMaterial || o.material.type === 'LineBasicMaterial'))) return;
    lines.push(o);
  });
  const groups = new Map();
  const v = new THREE.Vector3();
  for (const ln of lines) {
    const key = ln.material.uuid;
    if (!groups.has(key)) groups.set(key, { material: ln.material, arrays: [] });
    const src = ln.geometry.attributes.position.array;
    const out = new Float32Array(src.length);
    for (let i = 0; i < src.length; i += 3) {
      v.set(src[i], src[i + 1], src[i + 2]).applyMatrix4(ln.matrixWorld);
      out[i] = v.x; out[i + 1] = v.y; out[i + 2] = v.z;
    }
    groups.get(key).arrays.push(out);
  }
  for (const ln of lines) ln.parent.remove(ln);

  let mergedCount = 0;
  for (const { material, arrays } of groups.values()) {
    let total = 0;
    for (const a of arrays) total += a.length;
    const merged = new Float32Array(total);
    let off = 0;
    for (const a of arrays) { merged.set(a, off); off += a.length; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(merged, 3));
    const ls = new THREE.LineSegments(geo, material);
    ls.frustumCulled = false;
    ls.renderOrder = 2;
    ls.castShadow = false; ls.receiveShadow = false;
    ls.raycast = () => {};
    scene.add(ls);
    mergedCount++;
  }
  return { lines: lines.length, batches: mergedCount };
}

/**
 * Merge static, opaque MeshBasicMaterial / MeshToonMaterial meshes that share a
 * material into single draw calls. Animated groups (sliding doors) and special
 * materials (shaders, transparency, instancing) are left untouched.
 */
export function mergeStaticMeshes(scene) {
  scene.updateMatrixWorld(true);
  const allowed = new Set(['MeshBasicMaterial', 'MeshToonMaterial']);
  const candidates = [];
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh) return;
    if (Array.isArray(o.material)) return;
    const mat = o.material;
    if (!mat || !allowed.has(mat.type)) return;
    if (mat.transparent || mat.depthWrite === false) return;
    if (o.renderOrder !== 0) return;
    if (o.userData && o.userData.noMerge) return;
    if (hasDynamicAncestor(o, scene)) return;
    if (o.geometry.isInstancedBufferGeometry) return;
    candidates.push(o);
  });

  const groups = new Map();
  for (const m of candidates) {
    const key = m.material.uuid;
    if (!groups.has(key)) groups.set(key, { material: m.material, items: [] });
    groups.get(key).items.push(m);
  }

  let kept = 0, mergedDraws = 0;
  for (const { material, items } of groups.values()) {
    if (items.length < 2) { kept += items.length; continue; }
    const geos = [];
    let ok = true;
    for (const m of items) {
      let g;
      try {
        g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        for (const name of Object.keys(g.attributes)) {
          if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
        }
        if (!g.attributes.normal) g.computeVertexNormals();
        if (!g.attributes.uv) {
          const n = g.attributes.position.count;
          g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
        }
        if (!g.attributes.position || g.attributes.position.count === 0) { g.dispose(); ok = false; break; }
        g.morphAttributes = {};
        g.applyMatrix4(m.matrixWorld);
        geos.push(g);
      } catch (err) {
        console.warn('[merge] skipped geometry', err);
        ok = false; break;
      }
    }
    if (!ok) {
      for (const g of geos) g.dispose();
      kept += items.length;
      continue;
    }
    let merged = null;
    try { merged = mergeGeometries(geos, false); } catch (err) { console.warn('[merge] merge failed', err); }
    for (const g of geos) g.dispose();
    if (!merged) { kept += items.length; continue; }
    const mesh = new THREE.Mesh(merged, material);
    mesh.name = `merged:${material.name || material.type}`;
    mesh.castShadow = items.some((m) => m.castShadow);
    mesh.receiveShadow = items.some((m) => m.receiveShadow);
    mesh.frustumCulled = false;
    mesh.matrixAutoUpdate = false;
    mesh.raycast = () => {};
    scene.add(mesh);
    for (const m of items) m.parent.remove(m);
    mergedDraws++;
    void mergedDraws;
  }
  return { candidates: candidates.length, mergedGroups: [...groups.values()].filter((g) => g.items.length >= 2).length, kept };
}
