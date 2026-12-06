import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cadAssets} from '../src/data/cad-assets.js';
import {customE27} from '../src/data/custom-e27.js';
import {normalizeFitting,changeFitting} from '../src/models/fitting.js';
import {buildLuminaireScene} from '../src/models/luminaire-scene.js';
import {calculateLuminaire} from '../src/models/luminaire-light.js';
import {sourceBudget} from '../src/models/source-budget.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} vs ${b}`);
const [pose]=JSON.parse(readFileSync(new URL('../data/cad/'+cadAssets.bell03v6.file,import.meta.url)));
const checks=JSON.parse(readFileSync(new URL('../design/bellflower/bell03-taper-checks.json',import.meta.url)));

test('Sketch 3 keeps four facets, a tapered 25-degree corner profile and a socket inside the adapter',()=>{
 assert.notEqual(cadAssets.bell03.file,cadAssets.bell03v6.file);
 assert.equal(cadAssets.bell03.archive,cadAssets.bell02.archive);
 assert.equal(pose.meshes.length,16);
 assert.ok(!pose.meshes.some(m=>m.color[3]<1));
 const shell=pose.meshes.find(m=>m.name.includes('Four_panel_shade'));
 assert.ok(shell);
 const points=Array.from({length:shell.v.length/3},(_,i)=>shell.v.slice(i*3,i*3+3).map(v=>v/10));
 const slope=Math.tan(12.5*Math.PI/180);
 const corner=points.filter(p=>Math.min(Math.abs(p[0]),Math.abs(p[1]))<.15&&p[2]<155);
 assert.ok(corner.length>10);
 const intercepts=corner.map(p=>Math.hypot(p[0],p[1])+p[2]*slope);
 const lo=Math.min(...intercepts),hi=Math.max(...intercepts);
 assert.ok(hi-lo>4.6&&hi-lo<5.0);
 assert.ok(intercepts.every(k=>Math.min(Math.abs(k-lo),Math.abs(k-hi))<.2));
 const diagonal=points.filter(p=>Math.abs(Math.abs(p[0])-Math.abs(p[1]))<.15&&p[2]<100);
 assert.ok(diagonal.length>5);
 assert.ok(diagonal.some(p=>Math.hypot(p[0],p[1])/(hi-p[2]*slope)<.9),'Four-panel section must differ from a round cone');
 assert.ok(checks.shell_width_mm>190&&checks.shell_width_mm<210);
 near(checks.opening_full_deg,25);
 assert.ok(checks.adapter_min_z_mm<checks.socket_bottom_z_mm);
 assert.ok(checks.socket_top_z_mm<checks.adapter_max_z_mm);
 assert.ok(checks.variants.every(v=>v.clashes.length===0));
});

test('all three E27 lamps switch in Sketch 3 at a common 70mm recess and conserve light',()=>{
 let state=normalizeFitting({model:'bell03v6',mount:'bellCob',source:'v22d',install:120,
   plant:'monstera',plantSize:40,plantOffset:0,lampDistance:null,windowWeather:'off',hours:14});
 assert.equal(state.mount,'bellE27');
 const initial=buildLuminaireScene(state,pose);
 const shell=pose.meshes.find(m=>m.name.includes('Four_panel_shade'));
 const rim=Math.min(...shell.v.filter((_,i)=>i%3===2))/10000;
 let last=0;
 for(const source of Object.keys(customE27)){
  state=changeFitting(state,'source',source);
  const scene=buildLuminaireScene(state,pose);
  assert.deepEqual(scene.sources[0].p,initial.sources[0].p);
  assert.deepEqual(scene.crown,initial.crown);
  assert.equal(state.hours,14);assert.equal(state.install,120);
  near(scene.sources[0].p[2]-(rim+scene.zShift),.07);
  near(sourceBudget(state,1).wallW,customE27[source].watts);
  const result=calculateLuminaire(state,scene,16384),metric=result.metrics[result.middle];
  assert.ok(Number.isFinite(metric.mean)&&metric.mean>last);
  last=metric.mean;
  for(const m of result.metrics){
   const sum=['target','room','screen','housing','residual'].reduce((s,k)=>s+m.budget[k],0);
   assert.ok(Math.abs(sum-1)<.001);
  }
 }
});
