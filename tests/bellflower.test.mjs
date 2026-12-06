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
