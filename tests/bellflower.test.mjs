import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { cadAssets } from "../src/data/cad-assets.js";
import { luminaireGroups } from "../src/data/luminaires.js";
import { normalizeFitting } from "../src/models/fitting.js";
import { buildLuminaireScene } from "../src/models/luminaire-scene.js";

test("the five pendant studies load at CAD scale as separate, single-pose luminaires", () => {
  const expected = [
    ["bell01", 5, 170.2], ["bell02", 2, 118.7], ["bell03", 2, 164.5],
    ["bell01v6", 16, 630.2], ["bluebellv6", 16, 780.8],
  ];
  const pendants = luminaireGroups.find(group => group.id === "pendant").models;
  for (const [id, parts, height] of expected) {
    assert.ok(pendants.includes(id));
    const { file, archive } = cadAssets[id];
    const raw = readFileSync(new URL("../data/cad/" + file, import.meta.url));
    assert.ok(file.includes(createHash("sha256").update(raw).digest("hex").slice(0, 12)));
    assert.ok(existsSync(new URL("../" + archive, import.meta.url)));
    const [pose] = JSON.parse(raw);
    assert.equal(pose.meshes.length, parts);
    const z = pose.meshes.flatMap(m => m.v.filter((_, n) => n % 3 === 2));
    assert.ok(Math.abs((Math.max(...z) - Math.min(...z)) / 10 - height) < 1);
    const state = normalizeFitting({ model: id, pose: 2, install: 170 });
    assert.equal(state.pose, 0);
    const [source] = buildLuminaireScene(state, pose).sources;
    assert.ok(Math.abs(source.p[2] - 1.7) < 1e-8);
  }
  assert.equal(cadAssets.bell02.archive, cadAssets.bell03.archive);
  assert.notEqual(cadAssets.bell02.file, cadAssets.bell03.file);
});

test("all five shades reflect cavity rays, retain clear inserts and conserve photon weight", async () => {
  const { bellflowerTemplate, bellflowerFixture } = await import('../src/models/bellflower-optics.js');
  const { tracePath } = await import('../src/models/luminaire-light.js');
  for (const id of ['bell01', 'bell02', 'bell03', 'bell01v6', 'bluebellv6']) {
    const [pose] = JSON.parse(readFileSync(new URL('../data/cad/' + cadAssets[id].file, import.meta.url)));
    const template = bellflowerTemplate(pose);
    for (const [mesh, groups] of template.groups) {
      assert.equal(groups.inner.length + groups.outer.length, mesh.t.length);
      if (mesh.color[3] < 1 || /Cord|Cable|Socket|Shoulder/.test(mesh.name)) assert.equal(groups.inner.length, 0);
    }
    let reflected = 0;
    const fixture = bellflowerFixture(pose, 0.3, -0.5);
    const origin = [0, -0.5, pose.sources[0].center[2] / 1000 + 0.3];
    for (let i = 0; i < 128; i++) {
      const phi = i * 2.39996323, mu = (i + 0.5) / 128, q = Math.sqrt(1 - mu * mu);
      const direction = [q * Math.cos(phi), q * Math.sin(phi), -mu];
      // A stale saved absorbing-screen choice must not override a fixed mirror coating.
      const path = tracePath({ triangles:[], fixture, leafBVH:null }, origin, direction, 'absorb', 0);
      assert.ok(Math.abs(path.weight + path.absorbed - 1) < 1e-10, id);
      reflected += path.bounces > 0;
      if (path.bounces > 0) assert.ok(path.absorbed > 0);
      const hit = fixture.hit(origin, direction);
      if (hit && hit.kind === 'screen') {
        assert.equal(hit.material, 'mirror');
        const outside = origin.map((v, j) => v + direction[j] * (hit.distance + 1e-5));
        const reverse = fixture.hit(outside, direction.map(v => -v));
        assert.equal(reverse?.kind, 'housing');
      }
    }
    assert.ok(reflected > 0, `${id} must reflect rays from its cavity`);
    const state = normalizeFitting({model:id});
    const scene = buildLuminaireScene(state, pose);
    assert.ok(scene.fixture, id);
  }
});
