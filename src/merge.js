import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';

// Collapse many small meshes sharing materials into one mesh per material.
// Keeps draw calls low without changing the hand-built geometry.
export function mergeMeshesByMaterial(meshes, parent, { keep = null } = {}) {
  const buckets = new Map();
  for (const mesh of meshes) {
    if (!mesh.isMesh || mesh.userData.noMerge) continue;
    if (keep && !keep(mesh)) continue;
    const key = mesh.material.uuid + (mesh.castShadow ? 'c' : 'n') + (mesh.receiveShadow ? 'r' : 'n');
    if (!buckets.has(key)) buckets.set(key, { material: mesh.material, geos: [], cast: false, receive: false, meshes: [] });
    const b = buckets.get(key);
    b.cast ||= mesh.castShadow;
    b.receive ||= mesh.receiveShadow;
    b.meshes.push(mesh);
  }
  const merged = [];
  for (const b of buckets.values()) {
    const geos = [];
    for (const mesh of b.meshes) {
      mesh.updateMatrix();
      let g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      g.applyMatrix4(mesh.matrix);
      // Keep only the attributes every geometry has
      for (const name of Object.keys(g.attributes)) {
        if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
      }
      geos.push(g);
    }
    if (!geos.length) continue;
    const mergedGeo = geos.length === 1 ? geos[0] : BufferGeometryUtils.mergeGeometries(geos, false);
    if (!mergedGeo) {
      geos.forEach((g) => g.dispose());
      continue;
    }
    mergedGeo.computeBoundingSphere();
    mergedGeo.computeBoundingBox();
    const out = new THREE.Mesh(mergedGeo, b.material);
    out.castShadow = b.cast;
    out.receiveShadow = b.receive;
    merged.push(out);
  }
  for (const b of buckets.values()) {
    for (const mesh of b.meshes) parent.remove(mesh);
  }
  for (const m of merged) parent.add(m);
  return merged;
}

export function mergeGroup(group, opts = {}) {
  return mergeMeshesByMaterial(group.children.slice(), group, opts);
}
