import * as THREE from 'three';

/**
 * Recomputes vertex normals by grouping vertices that share the same 3D position,
 * regardless of UV or other attributes. This produces smooth shading across UV
 * seams — equivalent to Blender's "Shade Smooth" without Auto Smooth angle limit.
 *
 * Standard computeVertexNormals() only averages within vertices that share an
 * index, so it fails on GLB exports where each face has its own split vertices
 * (common when Blender bakes normals or applies edge splits).
 */
export function computePositionSmoothNormals(geometry: THREE.BufferGeometry): void {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute;
  const count = position.count;

  // Group vertex indices by rounded 3D position to handle float precision
  const posMap = new Map<string, number[]>();
  for (let i = 0; i < count; i++) {
    const key = [
      Math.round(position.getX(i) * 1e5),
      Math.round(position.getY(i) * 1e5),
      Math.round(position.getZ(i) * 1e5),
    ].join(',');
    let group = posMap.get(key);
    if (!group) { group = []; posMap.set(key, group); }
    group.push(i);
  }

  // Accumulate face normals at every co-located vertex
  const acc = new Float32Array(count * 3);

  function accumulateFace(iA: number, iB: number, iC: number): void {
    const ax = position.getX(iA), ay = position.getY(iA), az = position.getZ(iA);
    const bx = position.getX(iB), by = position.getY(iB), bz = position.getZ(iB);
    const cx = position.getX(iC), cy = position.getY(iC), cz = position.getZ(iC);

    // Face normal = (C−B) × (A−B)
    const cbx = cx - bx, cby = cy - by, cbz = cz - bz;
    const abx = ax - bx, aby = ay - by, abz = az - bz;
    const nx = cby * abz - cbz * aby;
    const ny = cbz * abx - cbx * abz;
    const nz = cbx * aby - cby * abx;
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
    if (len === 0) return;
    const fnx = nx / len, fny = ny / len, fnz = nz / len;

    for (const vi of [iA, iB, iC]) {
      const key = [
        Math.round(position.getX(vi) * 1e5),
        Math.round(position.getY(vi) * 1e5),
        Math.round(position.getZ(vi) * 1e5),
      ].join(',');
      const group = posMap.get(key)!;
      for (const idx of group) {
        acc[idx * 3]     += fnx;
        acc[idx * 3 + 1] += fny;
        acc[idx * 3 + 2] += fnz;
      }
    }
  }

  const index = geometry.index;
  if (index) {
    for (let i = 0; i < index.count; i += 3) {
      accumulateFace(index.getX(i), index.getX(i + 1), index.getX(i + 2));
    }
  } else {
    for (let i = 0; i < count; i += 3) {
      accumulateFace(i, i + 1, i + 2);
    }
  }

  // Normalize accumulated vectors and write back to the normal attribute
  for (let i = 0; i < count; i++) {
    const x = acc[i * 3], y = acc[i * 3 + 1], z = acc[i * 3 + 2];
    const len = Math.sqrt(x * x + y * y + z * z);
    if (len > 0) {
      acc[i * 3]     /= len;
      acc[i * 3 + 1] /= len;
      acc[i * 3 + 2] /= len;
    }
  }

  if (geometry.hasAttribute('normal')) {
    const normal = geometry.getAttribute('normal') as THREE.BufferAttribute;
    (normal.array as Float32Array).set(acc);
    normal.needsUpdate = true;
  } else {
    geometry.setAttribute('normal', new THREE.BufferAttribute(acc, 3));
  }
}
