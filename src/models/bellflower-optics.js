import { buildLeafBVH, hitLeaves, leafTriangle } from "./leaf-bvh.js";
import { dot, sub } from "./crown.js";

// Design finish, not a measured reflectance of a manufactured coating.
export const BELLFLOWER_REFLECTANCE = 0.9;
const cache = new WeakMap();
const shellName = /Petal_shell|Petal_shade|Four_panel_shade|Blue_corolla|Dome_cap|_-_Crown/;

// STEP solids have outward winding on both the outer and cavity skins.
// Select the inward-facing cavity faces, rather than making the entire solid metal.
export function bellflowerTemplate(pose) {
  if (cache.has(pose)) return cache.get(pose);
  const triangles = [], groups = new Map();
  const sourceZ = pose.sources[0].center[2] / 1000;
  for (const mesh of pose.meshes) {
    const inner = [], outer = [];
    for (let i = 0; i < mesh.t.length; i += 3) {
      const indices = mesh.t.slice(i, i + 3);
      const points = indices.map(k => mesh.v.slice(k * 3, k * 3 + 3).map(v => v / 10000));
      const n = leafTriangle(points).n;
      const p = points[0].map((_, j) => points.reduce((s, v) => s + v[j], 0) / 3);
      const radius = Math.hypot(p[0], p[1]);
      const inward = shellName.test(mesh.name) && mesh.color[3] === 1 &&
        ((radius > 1e-6 && (n[0] * p[0] + n[1] * p[1]) / radius < -0.02) ||
         (p[2] > sourceZ && n[2] < -0.9));
      (inward ? inner : outer).push(...indices);
      // Clear inserts and the opal diffuser remain transmissive. Their measured
      // transmission/scattering is unknown and is not inferred from display alpha.
      if (mesh.color[3] === 1) triangles.push({ points, n, inward });
    }
    groups.set(mesh, { inner, outer });
  }
  const bvh = buildLeafBVH(triangles.map((t, patch) => ({points:t.points, patch})));
  const result = { groups, triangles, bvh };
  cache.set(pose, result);
  return result;
}

export function bellflowerFixture(pose, zShift, yShift, finish = {}) {
  const material = finish.material ?? "mirror";
  const reflectance = material === "absorb" ? 0 : finish.reflectance ?? BELLFLOWER_REFLECTANCE;
  const template = bellflowerTemplate(pose);
  return {
    hit(origin, direction, limit = Infinity) {
      const hit = hitLeaves(template.bvh, sub(origin, [0, yShift, zShift]), direction, limit);
      if (!hit) return null;
      const t = template.triangles[hit.patch];
      const cavity = t.inward && dot(direction, t.n) < 0;
      return { distance:hit.distance, n:t.n, kind:cavity ? "screen" : "housing",
        material, reflectance };
    },
  };
}
