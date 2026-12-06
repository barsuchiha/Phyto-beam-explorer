import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {cadAssets} from '../src/data/cad-assets.js';
import {podModules} from '../src/data/pod1000.js';
import {normalizeFitting,changeFitting,sourceFit} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
import {lightOutput,calculateLuminaire,tracePath} from '../src/models/luminaire-light.js';
import {sourceBudget} from '../src/models/source-budget.js';
import {add,mul} from '../src/models/crown.js';
for(const model of ['podFloor','podPendant']){
 const raw=readFileSync(new URL('../data/cad/'+cadAssets[model].file,import.meta.url));
 const [pose]=JSON.parse(raw);
for(const podBeam of [30,50]){
 test(model+podBeam+podBeam+' CAD, source direction and custom module budget agree',()=>{
  assert.ok(cadAssets[model].file.includes(createHash('sha256').update(raw).digest('hex').slice(0,12)));
  assert.ok(existsSync(new URL('../'+cadAssets[model].archive,import.meta.url)));
  const state=normalizeFitting({model,podBeam,source:'podLED24',plantOffset:0,lampDistance:null});
  const scene=buildLuminaireScene(state,pose);assert.equal(scene.sources.length,1);
  assert.deepEqual(scene.sources[0].n,model==='podFloor'?[0,-1,0]:[0,0,-1]);
  assert.equal(scene.collision,false);
  const near=buildLuminaireScene(normalizeFitting({...state,windowDistance:5}),pose);
  assert.ok(near.lampPlacement.gap>=.05-1e-8);
  const initial=scene.sources[0].p;
  for(const source of Object.keys(podModules)){
   assert.equal(sourceFit('podRail',source).ok,true);
   const s=changeFitting(state,'source',source),g=buildLuminaireScene(s,pose),b=sourceBudget(s,1);
   assert.deepEqual(g.sources[0].p,initial);
   assert.equal(g.sources[0].w,.0028);assert.equal(g.sources[0].d,.9);
   assert.ok(Math.abs(b.wallW-podModules[source].ledCount*2.67*.055/.9)<1e-10);
   assert.deepEqual(b.fluxes,lightOutput(s,1).fluxes);
  }
  assert.equal(sourceFit('bellE27','podLED24').ok,false);
 });
 test(model+podBeam+' physical cutoff blocks every tested ray at or beyond the selected half angle',()=>{
  for(const podOptic of ['cutoff','lens']){
   const s=normalizeFitting({model,podBeam,source:'podLED24',podOptic,lampDistance:null}),g=buildLuminaireScene(s,pose),source=g.sources[0];
   const geo={triangles:[],fixture:g.fixture,leafBVH:null,room:null};
   for(const x of [-.0014,0,.0014])for(const z of [-.4,0,.4])for(const angle of [-70,-50,-podBeam/2,podBeam/2,50,70]){
    const o=add(source.p,add(mul(source.u,x),mul(source.v,z))),a=angle*Math.PI/180;
    const d=add(mul(source.n,Math.cos(a)),mul(source.u,Math.sin(a)));
    const r=tracePath(geo,o,d,'mirror',1);
    assert.equal(r.kind,'housing');assert.ok(Math.abs(r.weight+r.absorbed-1)<1e-10);
   }
   const wide=(podBeam===50?18:9)*Math.PI/180;
   const wideDirection=add(mul(source.n,Math.cos(wide)),mul(source.u,Math.sin(wide)));
   assert.equal(tracePath(geo,source.p,wideDirection,'mirror',1).kind,'room');
   const r=tracePath(geo,source.p,source.n,'mirror',1);
   assert.equal(r.kind,'room');assert.ok(Math.abs(r.weight-(podOptic==='lens'?.85:1))<1e-10);
  }
  const s=normalizeFitting({model,podBeam,source:'podLED24',podOptic:'original',lampDistance:null}),g=buildLuminaireScene(s,pose),source=g.sources[0];
  const a=20*Math.PI/180,d=add(mul(source.n,Math.cos(a)),mul(source.u,Math.sin(a)));
  assert.equal(tracePath({triangles:[],fixture:g.fixture,leafBVH:null},add(source.p,mul(source.v,.4)),d,'absorb',0).kind,'room');
 });
 test(model+podBeam+' optical variants preserve input power and close photon accounting',()=>{
  let original=null;
  for(const podOptic of ['original','cutoff','lens']){
   const s=normalizeFitting({model,podBeam,source:'podLED24',podOptic,plantOffset:0}),g=buildLuminaireScene(s,pose),r=calculateLuminaire(s,g,32768);
   assert.equal(sourceBudget(s,1).wallW,podModules.podLED24.watts);
   original??=r.output.fluxes;assert.deepEqual(r.output.fluxes,original);
   for(const m of r.metrics){assert.ok(Number.isFinite(m.mean));assert.ok(Math.abs(['target','room','housing','screen','residual'].reduce((t,k)=>t+m.budget[k],0)-1)<1e-8);}
   assert.deepEqual(lightOutput({...s,enabled:false},1).fluxes,[0,0,0]);
  }
 });
}

}
