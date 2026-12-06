// Relative design comparison on an unobstructed horizontal disk. Not a
// measurement of a plant, glazing transmission or a manufactured lamp lens.
import {readFileSync,writeFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';
import {customE27} from '../src/data/custom-e27.js';
import {normalizeFitting} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
import {calculateLuminaire} from '../src/models/luminaire-light.js';
import {triangleArea} from '../src/models/leaf-geometry.js';
const model=process.argv[2] ?? 'bell01v6';
const output=process.argv[3] ?? 'concentration-checks.json';
if (!['bell01v6','bell03v6'].includes(model)) throw new Error('Unsupported compact shade');
const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets[model].file,import.meta.url)));
const source='customE27_24',saved=customE27[source].angle,rows=[];
try {
 for (const angle of [120,60]) {
  customE27[source].angle=angle;
  const state=normalizeFitting({model,source,install:150,lampDistance:null});
  const scene=buildLuminaireScene(state,pose),p=scene.sources[0].p;
  const center=[p[0],p[1],p[2]-.35],r=.20;
  const point=i=>[center[0]+r*Math.cos(i*2*Math.PI/128),center[1]+r*Math.sin(i*2*Math.PI/128),center[2]];
  const triangles=Array.from({length:128},(_,i)=>[center,point(i),point(i+1)]);
  const area=triangles.reduce((s,t)=>s+triangleArea(...t),0);
  const leafGeometry={leaves:[{id:0,area,patches:[0]}],patches:[{id:0,leaf:0,area,triangles}],
   triangles:triangles.map(points=>({points,leaf:0,patch:0}))};
  const result=calculateLuminaire(state,{...scene,room:null,leafGeometry},131072);
  const metric=result.metrics[result.middle];
  rows.push({source_profile_fwhm_deg:angle,source_ppf:result.output.fluxes[result.middle],
   target_diameter_cm:40,emitter_to_target_cm:35,mean_ppfd:result.leaves[0].sides[0].mean,
   captured_fraction:metric.budget.target,photon_budget_sum:['target','room','screen','housing','residual'].reduce((s,k)=>s+metric.budget[k],0)});
 }
} finally {customE27[source].angle=saved;}
writeFileSync(new URL('../design/bellflower/'+output,import.meta.url),JSON.stringify({
 model, assumptions:'Horizontal disk, no window or other leaves. Any clear shade transmission/refraction is omitted; Sketch 3 has no clear cup. Hypothetical normalized source profiles.',results:rows},null,2)+'\n');
console.log(rows);
