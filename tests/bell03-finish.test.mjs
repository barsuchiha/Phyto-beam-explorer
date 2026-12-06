import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';
import {normalizeFitting,changeFitting} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
import {bellflowerTemplate} from '../src/models/bellflower-optics.js';
import {tracePath,calculateLuminaire,lightOutput} from '../src/models/luminaire-light.js';
import {sourceBudget} from '../src/models/source-budget.js';
for (const model of ['bell03v6','bellRoundE27']) {
const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets[model].file,import.meta.url)));

test(model+'  applies each finish only on cavity faces while preserving source and placement',()=>{
 const initial=normalizeFitting({model,source:'customE27_16',beamAngle:40,reflectance:90});
 const first=buildLuminaireScene(initial,pose);
 const t=bellflowerTemplate(pose).triangles.find(t=>t.inward);
 const p=t.points[0].map((_,j)=>t.points.reduce((sum,v)=>sum+v[j],0)/3);
 for(const material of ['mirror','diffuse','absorb']){
  const state=changeFitting(initial,'material',material),scene=buildLuminaireScene(state,pose);
  assert.deepEqual(scene.sources,first.sources);assert.deepEqual(scene.crown,first.crown);
  assert.deepEqual(sourceBudget(state,1),sourceBudget(initial,1));
  assert.deepEqual(lightOutput(state,1).fluxes,lightOutput(initial,1).fluxes);
  assert.deepEqual(lightOutput(state,1).curves,[40,40,40]);
  const o=p.map((v,j)=>v+[0,scene.sources[0].p[1],scene.zShift][j]+t.n[j]*1e-5);
  const d=t.n.map(v=>-v),hit=scene.fixture.hit(o,d);
  assert.equal(hit?.kind,'screen');assert.equal(hit.material,material);
  assert.equal(hit.reflectance,material==='absorb'?0:.9);
  const path=tracePath({triangles:[],fixture:scene.fixture,leafBVH:null},o,d,'mirror',1);
  assert.ok(Math.abs(path.weight+path.absorbed-1)<1e-9);
  if(material==='absorb') {assert.equal(path.kind,'screen');assert.equal(path.bounces,0);}
  else assert.ok(path.bounces>0);
  const outside=o.map((v,j)=>v+d[j]*(hit.distance+1e-5));
  assert.equal(scene.fixture.hit(outside,d.map(v=>-v))?.kind,'housing');
 }
 const other=buildLuminaireScene(normalizeFitting({model:'bell01v6',material:'absorb'}),
  JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets.bell01v6.file,import.meta.url)))[0]);
 assert.ok(other.fixture);
});

test(model+' all three finishes conserve photons at fixed lamp PPF and produce different transport',()=>{
 const fractions=[];
 for(const material of ['mirror','diffuse','absorb']){
  const state=normalizeFitting({model,source:'customE27_24',beamAngle:60,material,install:120,plantSize:40,plantOffset:0});
  const result=calculateLuminaire(state,buildLuminaireScene(state,pose),32768);
  assert.deepEqual(result.output.fluxes,lightOutput(state,1).fluxes);
  const metric=result.metrics[result.middle];
  for(const m of result.metrics)
   assert.ok(Math.abs(['target','room','screen','housing','residual'].reduce((s,k)=>s+m.budget[k],0)-1)<.001);
  fractions.push(metric.budget.screen);
 }
 assert.ok(fractions[2]>fractions[0],JSON.stringify(fractions));
 assert.notEqual(fractions[1],fractions[0]);
});

}
