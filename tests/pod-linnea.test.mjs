import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';import {normalizeFitting} from '../src/models/fitting.js';import {buildLuminaireScene} from '../src/models/luminaire-scene.js';import {sourceBudget} from '../src/models/source-budget.js';import {lightOutput,tracePath,calculateLuminaire} from '../src/models/luminaire-light.js';import {add,mul,intensity} from '../src/models/crown.js';import {podModules} from '../src/data/pod1000.js';import {podLinneaModules} from '../src/data/pod-linnea.js';
test('LINNEA profile integrates to one and retains published half/tenth maximum tails',()=>{
 let total=0;for(let i=0;i<100000;i++)total+=2*Math.PI*intensity('linnea30',(i+.5)/100000)/100000;
 assert.ok(Math.abs(total-1)<1e-6);const peak=intensity('linnea30',1);for(const [angle,ratio]of[[14,.5],[28.5,.1]])assert.ok(Math.abs(intensity('linnea30',Math.cos(angle*Math.PI/180))/peak-ratio)<1e-8);
});
for(const model of ['podLinneaFloor','podLinneaPendant']){
 const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets[model].file,import.meta.url)));
 test(model+' three lenses keep equal wall watts but recalculate LED output at each current',()=>{
  for(const power of [12,24,36]){
   const s=normalizeFitting({model,source:'podLinnea'+power,podBeam:50}),g=buildLuminaireScene(s,pose),b=sourceBudget(s,g.sources.length),m=podLinneaModules[s.source];
   assert.equal(g.sources.length,3);assert.equal(s.podBeam,30);assert.equal(s.podOptic,'linneaCutoff');assert.ok(Math.abs(b.wallW-podModules['podLED'+power].watts)<1e-10);
   assert.ok(Math.abs(m.currentMA/1000*m.voltage*72/.9-b.wallW)<1e-10);assert.ok(m.currentMA<480);
   assert.deepEqual(b.fluxes,lightOutput(s,3).fluxes);assert.equal(g.sources[0].w,.043);assert.equal(g.sources[0].d,.2836);
   if(power>12)assert.ok(b.sourcePPF<podModules['podLED'+power].ppfLevels[1]);
  }
 });
 test(model+' every louvre channel blocks ±15 degrees across its entrance aperture',()=>{
  const s=normalizeFitting({model,source:'podLinnea24',lampDistance:null}),g=buildLuminaireScene(s,pose),geo={triangles:[],fixture:g.fixture,leafBVH:null};
  for(const e of g.sources)for(let cell=0;cell<7;cell++)for(const offset of [.0001,.0025,.0049])for(const v of [-.13,0,.13])for(const angle of [-60,-30,-15,15,30,60]){
   const x=-.0205+cell*.006+offset,o=add(e.p,add(mul(e.u,x),mul(e.v,v))),a=angle*Math.PI/180,d=add(mul(e.n,Math.cos(a)),mul(e.u,Math.sin(a))),r=tracePath(geo,o,d,'mirror',1);
   assert.equal(r.kind,'housing');assert.ok(Math.abs(r.weight+r.absorbed-1)<1e-9);
  }
  const e=g.sources[1];assert.equal(tracePath(geo,e.p,e.n,'absorb',0).kind,'room');
  const open=buildLuminaireScene(normalizeFitting({...s,podOptic:'linnea'}),pose),a=20*Math.PI/180;
  assert.equal(tracePath({triangles:[],fixture:open.fixture,leafBVH:null},open.sources[1].p,add(mul(e.n,Math.cos(a)),mul(e.u,Math.sin(a))),'absorb',0).kind,'room');
 });
 test(model+' photon budget and worker payload close in both optical modes',()=>{
  for(const podOptic of ['linnea','linneaCutoff']){
   const s=normalizeFitting({model,source:'podLinnea24',podOptic}),g=buildLuminaireScene(s,pose),r=calculateLuminaire(s,g,32768);
   assert.doesNotThrow(()=>structuredClone(r));for(const m of r.metrics)assert.ok(Math.abs(['target','room','housing','screen','residual'].reduce((t,k)=>t+m.budget[k],0)-1)<1e-8);
  }
 });
}
