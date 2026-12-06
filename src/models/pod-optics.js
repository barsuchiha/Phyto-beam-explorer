import {buildLeafBVH,hitLeaves} from './leaf-bvh.js';
import {sub} from './crown.js';
const cache=new WeakMap();
function template(pose,cutoff,beam){
 const key=`${cutoff}:${beam}`;
 let variants=cache.get(pose);if(!variants){variants=new Map();cache.set(pose,variants);}
 if(variants.has(key))return variants.get(key);
 const triangles=[];
 for(const m of pose.meshes){
  if(m.color[3]<1||(m.cutoff&&(!cutoff||m.podBeam!==beam)))continue;
  for(let i=0;i<m.t.length;i+=3){
   const points=m.t.slice(i,i+3).map(k=>m.v.slice(k*3,k*3+3).map(x=>x/10000));
   triangles.push({points,patch:triangles.length});
  }
 }
 const bvh=buildLeafBVH(triangles);variants.set(key,bvh);return bvh;
}
// All internal pod surfaces are black absorbers in this study. No synthetic
// angular cutoff: the actual CAD cassette stops rays by first-hit intersection.
export function podFixture(pose,zShift,yShift,cutoff=true,initialTransmission=1,beam=30){
 const bvh=template(pose,cutoff,beam);
 return {initialTransmission,hit(o,d,limit=Infinity){
  const hit=hitLeaves(bvh,sub(o,[0,yShift,zShift]),d,limit);
  return hit?{distance:hit.distance,kind:'housing',material:'absorb',reflectance:0}:null;
 }};
}
