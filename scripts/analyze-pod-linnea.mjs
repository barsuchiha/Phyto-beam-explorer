import {readFileSync,writeFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';
import {normalizeFitting} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
import {sourceBudget} from '../src/models/source-budget.js';
import {lightOutput,tracePath} from '../src/models/luminaire-light.js';
import {createLinneaCurve} from '../src/models/linnea-curve.js';
import {buildLeafBVH,hitLeaves,leafTriangle} from '../src/models/leaf-bvh.js';
import {intensity,add,mul,sub,dot,unit} from '../src/models/crown.js';
const out=new URL('../design/pod1000/linnea30/',import.meta.url),results=[],sensitivity=[];
const radical=(i,b)=>{let x=0,f=1/b;while(i){x+=i%b*f;i=Math.floor(i/b);f/=b;}return x;};
const configs=[{id:'old30',model:'podFloor',source:'podLED24',podOptic:'cutoff'},{id:'linnea',model:'podLinneaFloor',source:'podLinnea24',podOptic:'linnea'},{id:'linneaCutoff',model:'podLinneaFloor',source:'podLinnea24',podOptic:'linneaCutoff'}];
function run(config,rays,{width=43,fwhm=28,fwtm=57,transmission=.94,reflectance=0}={}){
 const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets[config.model].file,import.meta.url)));
 const state=normalizeFitting({...config,podBeam:30,plantOffset:0,lampDistance:null});
 const scene=buildLuminaireScene(state,pose),linnea=scene.model.linnea,output=lightOutput(state,scene.sources.length),s=scene.sources[0];
 if(linnea)for(const e of scene.sources)e.w=width/1000;
 let fixture=scene.fixture;
 if(linnea){fixture={...fixture,initialTransmission:transmission};if(reflectance){
  const tris=[];for(const m of pose.meshes)if(m.color[3]===1&&(!m.cutoff||state.podOptic==='linneaCutoff'))for(let j=0;j<m.t.length;j+=3){const points=m.t.slice(j,j+3).map(k=>m.v.slice(k*3,k*3+3).map(v=>v/10000));tris.push(leafTriangle(points,{points,patch:tris.length}));}
  const bvh=buildLeafBVH(tris);fixture.hit=(o,d,limit=Infinity)=>{const h=hitLeaves(bvh,sub(o,[0,0,scene.zShift]),d,limit);return h?{distance:h.distance,n:tris[h.patch].n,kind:'screen',material:'diffuse',reflectance}:null;};
 }}
 const geometry={triangles:[],fixture,leafBVH:null,room:null};
 const avg=scene.sources.reduce((a,e)=>add(a,mul(e.p,1/scene.sources.length)),[0,0,0]),reference=linnea?sub(avg,mul(s.n,.015201)):avg;
 const curve=linnea?createLinneaCurve(fwhm,fwtm):output.curves[1],map=Array(10000).fill(0),b={target:0,spill:0,lens:0,housing:0,other_escape:0,residual:0,total:0,outside30:0};let maxAngle=0;
 for(let i=1;i<=rays;i++){
  const emitter=scene.sources[Math.min(scene.sources.length-1,Math.floor(radical(i,5)*scene.sources.length))];
  const mu=radical(i,2),phi=2*Math.PI*radical(i,3),q=Math.sqrt(1-mu*mu),w=2*Math.PI*intensity(curve,mu,phi)/rays;
  const origin=add(emitter.p,add(mul(emitter.u,(radical(i,7)-.5)*emitter.w),mul(emitter.v,(radical(i,11)-.5)*emitter.d)));
  const d=add(mul(s.n,mu),add(mul(s.u,q*Math.cos(phi)),mul(s.v,q*Math.sin(phi))));
  const r=tracePath(geometry,origin,d,'absorb',0,i),lensLoss=linnea?1-transmission:0;b.total+=w;b.lens+=w*lensLoss;b.housing+=w*(r.absorbed-lensLoss);
  if(['housing','screen'].includes(r.kind)){b.housing+=w*r.weight;continue;}if(r.kind==='residual'){b.residual+=w*r.weight;continue;}
  const dir=unit(sub(r.path.at(-1),r.path.at(-2))),last=r.path.at(-2),forward=dot(dir,s.n),angle=Math.abs(Math.atan2(dot(dir,s.u),forward))*180/Math.PI;
  if(w*r.weight>1e-14){maxAngle=Math.max(maxAngle,angle);if(angle>15+1e-6)b.outside30+=w*r.weight;}
  const t=(.35-dot(sub(last,reference),s.n))/forward;
  if(t<=0||forward<=0){b.other_escape+=w*r.weight;continue;}
  const p=sub(add(last,mul(dir,t)),reference),x=dot(p,s.u),y=dot(p,s.v);b[Math.abs(x)<=.2&&Math.abs(y)<=.5?'target':'spill']+=w*r.weight;
  const ix=Math.floor((x+.5)/.01),iy=Math.floor((y+1)/.02);if(ix>=0&&ix<100&&iy>=0&&iy<100)map[iy*100+ix]+=w*r.weight;
 }
 const total=b.total;for(const k of Object.keys(b))b[k]/=total;
 const flux=output.fluxes[1],budget=sourceBudget(state,scene.sources.length),row={...config,rays,width,fwhm,fwtm,transmission,reflectance,wallW:budget.wallW,sourcePPF:flux,budget:b,meanPPFD:b.target*flux/.4,escapePPF:(b.target+b.spill+b.other_escape)*flux,fullMaxAngle:2*maxAngle,budgetSum:b.target+b.spill+b.lens+b.housing+b.other_escape+b.residual};
 if(rays===262144)row.map={nx:100,ny:100,ppfd:map.map(w=>w/total*flux/.0002)};
 console.log({...row,map:undefined});return row;
}
for(const config of configs)for(const rays of [65536,262144])results.push(run(config,rays));
// Rotational equivalence of the two mounting arrangements.
results.push(run({...configs[2],id:'linneaCutoffPendant',model:'podLinneaPendant'},262144));
for(const scenario of [{width:30},{width:15},{fwhm:26,fwtm:52,transmission:.96},{fwhm:30,fwtm:62,transmission:.90},{reflectance:.03},{reflectance:.08}])sensitivity.push(run(configs[2],65536,scenario));
writeFileSync(new URL('results.json',out),JSON.stringify({receiver:{width:.4,length:1,distanceFromLED:.35},results,sensitivity},null,2)+'\n');
writeFileSync(new URL('results.csv',out),'id,rays,wall_W,source_PPF,target_fraction,spill_fraction,lens_loss,housing_loss,other_escape,residual,mean_PPFD,full_max_transverse_deg,outside30,budget_sum\n'+[...results,...sensitivity].map(r=>[r.id,r.rays,r.wallW,r.sourcePPF,r.budget.target,r.budget.spill,r.budget.lens,r.budget.housing,r.budget.other_escape,r.budget.residual,r.meanPPFD,r.fullMaxAngle,r.budget.outside30,r.budgetSum].join(',')).join('\n')+'\n');
const summary=Object.fromEntries(results.filter(r=>r.rays===262144&&r.model!=='podLinneaPendant').map(({id,wallW,sourcePPF,budget,meanPPFD,fullMaxAngle})=>[id,{wallW,sourcePPF,budget,meanPPFD,fullMaxAngle}]));
writeFileSync(new URL('../src/data/pod-linnea-results.js',import.meta.url),'// Generated from explicit transport: scripts/analyze-pod-linnea.mjs\nexport const podLinneaResults = '+JSON.stringify(summary,null,2)+';\n');
