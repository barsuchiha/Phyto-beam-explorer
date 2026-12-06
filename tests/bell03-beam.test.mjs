import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';
import {customE27} from '../src/data/custom-e27.js';
import {normalizeFitting,changeFitting} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
import {lightOutput,calculateLuminaire} from '../src/models/luminaire-light.js';
import {sourceBudget} from '../src/models/source-budget.js';
import {triangleArea} from '../src/models/leaf-geometry.js';
for (const model of ['bell03v6','bellRoundE27']) {
const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets[model].file,import.meta.url)));

test(model+'  beam selection preserves all three lamp powers, flux ranges, geometry and placement',()=>{
 for(const source of Object.keys(customE27)){
  const initial=normalizeFitting({model,source,install:140,plantOffset:10,plantSize:50,hours:14});
  const geometry=buildLuminaireScene(initial,pose),budget=sourceBudget(initial,1);
  for(const angle of [30,40,60]){
   const state=changeFitting(initial,'beamAngle',String(angle));
   assert.equal(state.beamAngle,angle);
   assert.deepEqual(lightOutput(state,1).curves,[angle,angle,angle]);
   assert.deepEqual(lightOutput(state,1).fluxes,lightOutput(initial,1).fluxes);
   assert.deepEqual(sourceBudget(state,1),budget);
   const scene=buildLuminaireScene(state,pose);
   for(const key of ["sources","boards","surfaces","crown","lampPlacement","zShift"])
    assert.deepEqual(scene[key],geometry[key]);
   assert.match(lightOutput(state,1).note,new RegExp(`пучок ${angle}°`));
   const off=lightOutput({...state,enabled:false},1);
   assert.ok(off.fluxes.every(f=>f===0));
   assert.deepEqual(off.curves,[angle,angle,angle]);
  }
  assert.equal(changeFitting(changeFitting(initial,'beamAngle',30),'source','customE27_24').beamAngle,30);
 }
 for(const beamAngle of [undefined,null,'oops',0,35,90,Infinity])
  assert.equal(normalizeFitting({model,beamAngle}).beamAngle,60);
 const other=normalizeFitting({model:'bell01v6',beamAngle:30});
 assert.equal(other.beamAngle,60);
 assert.deepEqual(lightOutput(other,1).curves,[60,60,60]);
 assert.equal(normalizeFitting(JSON.parse(JSON.stringify({model,beamAngle:40}))).beamAngle,40);
});

test(model+' narrower beams concentrate more of the same PPF on an aligned target with a closed photon budget',()=>{
 const fractions=[];
 for(const beamAngle of [60,40,30]){
  const state=normalizeFitting({model,source:'customE27_24',beamAngle});
  const scene=buildLuminaireScene(state,pose),p=scene.sources[0].p;
  const center=[p[0],p[1],p[2]-.5],radius=.15;
  const edge=i=>[center[0]+radius*Math.cos(i*2*Math.PI/64),center[1]+radius*Math.sin(i*2*Math.PI/64),center[2]];
  const triangles=Array.from({length:64},(_,i)=>[center,edge(i),edge(i+1)]);
  const area=triangles.reduce((s,t)=>s+triangleArea(...t),0);
  const leafGeometry={leaves:[{id:0,area,patches:[0]}],patches:[{id:0,leaf:0,area,triangles}],triangles:triangles.map(points=>({points,leaf:0,patch:0}))};
  const result=calculateLuminaire(state,{...scene,room:null,leafGeometry},65536);
  const metric=result.metrics[result.middle];
  assert.equal(result.output.fluxes[result.middle],customE27.customE27_24.ppfLevels[1]);
  for(const m of result.metrics)
   assert.ok(Math.abs(['target','room','screen','housing','residual'].reduce((s,k)=>s+m.budget[k],0)-1)<.001);
  fractions.push(metric.budget.target);
 }
 assert.ok(fractions[1]>fractions[0]*1.3,JSON.stringify(fractions));
 assert.ok(fractions[2]>fractions[1]*1.15,JSON.stringify(fractions));
});

}
