import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';
import {normalizeFitting,changeFitting} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets.bellRoundE27.file,import.meta.url)));
const report=JSON.parse(readFileSync(new URL('../design/bellflower/rounded-neck-checks.json',import.meta.url)));
test('rounded bell has a smooth taper, no v6 adapter and a socket enclosed by its neck',()=>{
 assert.equal(pose.meshes.length,4);
 assert.ok(pose.meshes.every(m=>!m.name.includes('Adapter')));
 const shell=pose.meshes.find(m=>m.name.includes('integrated_E27_neck'));
 assert.ok(shell);
 const points=Array.from({length:shell.v.length/3},(_,i)=>shell.v.slice(3*i,3*i+3).map(v=>v/10));
 assert.ok(Math.abs(Math.min(...points.map(p=>p[2])))<.1);
 assert.ok(Math.abs(Math.max(...points.map(p=>p[2]))-235)<.1);
 const band=(lo,hi)=>points.filter(p=>p[2]>=lo&&p[2]<=hi).map(p=>Math.hypot(p[0],p[1]));
 assert.ok(Math.max(...band(0,40))>100);
 assert.ok(Math.max(...band(100,145))>35&&Math.max(...band(100,145))<85);
 assert.ok(Math.max(...band(190,230))<26.2);
 assert.equal(report.adapter_present,false);
 assert.ok(report.shell_width_mm>200&&report.shell_width_mm<210);
 assert.ok(report.neck_start_z_mm<report.socket_bottom_z_mm);
 assert.ok(report.socket_top_z_mm<report.body_top_z_mm);
 assert.ok(report.neck_inner_diameter_mm>43);
 assert.ok(report.variants.every(v=>v.clashes.length===0&&v.recess_mm===70));
});
test('three lamps retain a 70mm recess in the rounded bell at different installation heights',()=>{
 for(const install of [90,150,200]){
  let state=normalizeFitting({model:'bellRoundE27',source:'customE27_16',install,beamAngle:30,material:'diffuse'});
  const initial=buildLuminaireScene(state,pose);
  for(const source of ['customE27_8','customE27_16','customE27_24']){
   state=changeFitting(state,'source',source);
   const scene=buildLuminaireScene(state,pose);
   assert.deepEqual(scene.sources[0].p,initial.sources[0].p);
   assert.ok(Math.abs(scene.sources[0].p[2]-scene.zShift-.07)<1e-8);
   assert.equal(state.beamAngle,30);assert.equal(state.material,'diffuse');
  }
 }
});
