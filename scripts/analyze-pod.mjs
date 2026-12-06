// Quantitative first-escape photon transport, independent of display renders.
import {readFileSync,writeFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';
import {normalizeFitting} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
import {lightOutput,tracePath} from '../src/models/luminaire-light.js';
import {intensity,add,mul,sub,dot,unit} from '../src/models/crown.js';
const out=new URL('../design/pod1000/',import.meta.url),results=[];
const radical=(i,base)=>{let x=0,f=1/base;while(i){x+=(i%base)*f;i=Math.floor(i/base);f/=base;}return x;};
const NX=100,NY=100,DX=.01,DY=.02;
for(const model of ['podFloor','podPendant']){
 const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets[model].file,import.meta.url)));
 for(const podBeam of [30,50])for(const podOptic of ['original','cutoff','lens'])for(const rays of [65536,262144]){
  const state=normalizeFitting({model,source:'podLED24',podOptic,podBeam,plantOffset:0,lampDistance:null});
  const scene=buildLuminaireScene(state,pose),s=scene.sources[0],output=lightOutput(state,1);
  const geometry={triangles:[],fixture:scene.fixture,leafBVH:null,room:null};
  const map=Array(NX*NY).fill(0),b={target:0,spill:0,absorption:0,other_escape:0,residual:0,total:0,outsideLimit:0};
  let maxAngle=0;
  for(let i=1;i<=rays;i++){
   const mu=radical(i,2),phi=2*Math.PI*radical(i,3),q=Math.sqrt(1-mu*mu);
   const o=add(s.p,add(mul(s.u,(radical(i,7)-.5)*s.w),mul(s.v,(radical(i,11)-.5)*s.d)));
   const d=add(mul(s.n,mu),add(mul(s.u,q*Math.cos(phi)),mul(s.v,q*Math.sin(phi))));
   const w=2*Math.PI*intensity(output.curves[1],mu,phi)/rays;
   const r=tracePath(geometry,o,d,'absorb',0,i);b.total+=w;b.absorption+=w*r.absorbed;
   if(r.kind==='housing'||r.kind==='screen'){b.absorption+=w*r.weight;continue;}
   if(r.kind==='residual'){b.residual+=w*r.weight;continue;}
   const dir=unit(sub(r.path.at(-1),r.path.at(-2))),last=r.path.at(-2),forward=dot(dir,s.n);
   const angle=Math.abs(Math.atan2(dot(dir,s.u),forward))*180/Math.PI;
   if(w*r.weight>1e-14){maxAngle=Math.max(maxAngle,angle);if(angle>podBeam/2+1e-6)b.outsideLimit+=w*r.weight;}
   const t=(.35-dot(sub(last,s.p),s.n))/forward;
   if(t<=0||forward<=0){b.other_escape+=w*r.weight;continue;}
   const p=sub(add(last,mul(dir,t)),s.p),x=dot(p,s.u),y=dot(p,s.v);
   b[Math.abs(x)<=.2&&Math.abs(y)<=.5?'target':'spill']+=w*r.weight;
   const ix=Math.floor((x+.5)/DX),iy=Math.floor((y+1)/DY);
   if(ix>=0&&ix<NX&&iy>=0&&iy<NY)map[iy*NX+ix]+=w*r.weight;
  }
  const total=b.total;for(const k of Object.keys(b))b[k]/=total;
  const flux=output.fluxes[1],row={model,podBeam,podOptic,rays,source_ppf:flux,mean_target_ppfd:b.target*flux/.4,
   max_transverse_half_angle_deg:maxAngle,fraction_outside_limit:b.outsideLimit,budget:b,
   budget_sum:b.target+b.spill+b.absorption+b.other_escape+b.residual};
  if(rays===262144){row.map={nx:NX,ny:NY,dx:DX,dy:DY,xmin:-.5,ymin:-1,ppfd:map.map(w=>w/total*flux/(DX*DY))};}
  results.push(row);console.log({...row,map:undefined});
 }
}
writeFileSync(new URL('optics-results.json',out),JSON.stringify({assumptions:'ASSUMPTIONS.md',target:{width_m:.4,length_m:1,distance_m:.35},results},null,2)+'\n');
writeFileSync(new URL('optics-results.csv',out),'model,beam_deg,optic,rays,source_ppf,target_mean_ppfd,target_fraction,spill_fraction,absorption_fraction,other_escape_fraction,max_half_angle_deg,outside_limit_fraction,budget_sum\n'+results.map(r=>[r.model,r.podBeam,r.podOptic,r.rays,r.source_ppf,r.mean_target_ppfd,r.budget.target,r.budget.spill,r.budget.absorption,r.budget.other_escape,r.max_transverse_half_angle_deg,r.fraction_outside_limit,r.budget_sum].join(',')).join('\n')+'\n');
