// Sensitivity to imperfect black surfaces. Not measured paint data.
import {readFileSync,writeFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';
import {normalizeFitting} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
import {lightOutput,tracePath} from '../src/models/luminaire-light.js';
import {buildLeafBVH,hitLeaves,leafTriangle} from '../src/models/leaf-bvh.js';
import {add,mul,sub,unit,dot,intensity} from '../src/models/crown.js';
const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets.podFloor.file,import.meta.url)));
const rad=(i,b)=>{let x=0,f=1/b;while(i){x+=i%b*f;i=Math.floor(i/b);f/=b;}return x;};
const results=[];
for(const podBeam of [30,50])for(const reflectance of [.03,.08])for(const podOptic of ['cutoff','lens']){
 const triangles=[];for(const m of pose.meshes)if(m.color[3]===1&&(!m.cutoff||m.podBeam===podBeam))for(let i=0;i<m.t.length;i+=3){
  const points=m.t.slice(i,i+3).map(k=>m.v.slice(k*3,k*3+3).map(v=>v/10000));triangles.push(leafTriangle(points,{points,patch:triangles.length}));
 }
 const bvh=buildLeafBVH(triangles);
 const state=normalizeFitting({model:'podFloor',source:'podLED24',podOptic,podBeam,lampDistance:null});
 const s=buildLuminaireScene(state,pose).sources[0],out=lightOutput(state,1),N=65536;
 const fixture={initialTransmission:podOptic==='lens'?.85:1,hit(o,d,limit=Infinity){const h=hitLeaves(bvh,o,d,limit);return h?{distance:h.distance,n:triangles[h.patch].n,kind:'screen',material:'diffuse',reflectance}:null;}};
 let total=0,escaped=0,outsideLimit=0,absorbed=0,residual=0;
 for(let i=1;i<=N;i++){
  const mu=rad(i,2),phi=2*Math.PI*rad(i,3),q=Math.sqrt(1-mu*mu),w=2*Math.PI*intensity(out.curves[1],mu,phi)/N;
  const o=add(s.p,add(mul(s.u,(rad(i,7)-.5)*s.w),mul(s.v,(rad(i,11)-.5)*s.d)));
  const d=add(mul(s.n,mu),add(mul(s.u,q*Math.cos(phi)),mul(s.v,q*Math.sin(phi))));
  const r=tracePath({triangles:[],fixture,leafBVH:null},o,d,'diffuse',reflectance,i);total+=w;absorbed+=w*r.absorbed;
  if(r.kind==='room'){
   escaped+=w*r.weight;const f=unit(sub(r.path.at(-1),r.path.at(-2)));
   if(Math.abs(Math.atan2(dot(f,s.u),dot(f,s.n)))>podBeam/2*Math.PI/180)outsideLimit+=w*r.weight;
  }else if(r.kind==='residual')residual+=w*r.weight;else absorbed+=w*r.weight;
 }
 const row={podBeam,reflectance,podOptic,rays:N,escaped_fraction:escaped/total,outsideLimit_fraction_of_LED:outsideLimit/total,outsideLimit_fraction_of_escape:outsideLimit/escaped,absorbed_fraction:absorbed/total,residual_fraction:residual/total,budget_sum:(escaped+absorbed+residual)/total};results.push(row);console.log(row);
}
writeFileSync(new URL('../design/pod1000/reflectance-sensitivity.json',import.meta.url),JSON.stringify({assumption:'All opaque surfaces: Lambertian reflectance 3% or 8%, not measured coatings',results},null,2)+'\n');
