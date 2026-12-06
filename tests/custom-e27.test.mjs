import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { customE27 } from '../src/data/custom-e27.js';
import { cadAssets } from '../src/data/cad-assets.js';
import { normalizeFitting, changeFitting, compatibleSources, sourceFit } from '../src/models/fitting.js';
import { sourceBudget } from '../src/models/source-budget.js';
import { lightOutput, calculateLuminaire } from '../src/models/luminaire-light.js';
import { buildLuminaireScene } from '../src/models/luminaire-scene.js';
import { customE27Body } from '../src/ui/custom-e27-body.js';
import * as T from '../src/vendor/three.module.min.js';

const ids = Object.keys(customE27);
const [pose] = JSON.parse(readFileSync(new URL('../data/cad/' + cadAssets.bell01v6.file, import.meta.url)));
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-8, `${a} vs ${b}`);

test('E27 switching preserves the common scene and 70mm recess, including migrated board saves', () => {
  assert.deepEqual(compatibleSources('bellE27'), ids);
  let state = normalizeFitting({model:'bell01v6',mount:'bellV6',source:'v22d',install:130,
    plant:'monstera',plantSize:40,plantOffset:0,lampDistance:null,hours:14});
  assert.equal(state.mount,'bellE27');
  assert.equal(state.source,ids[0]);
  const initial = buildLuminaireScene(state,pose);
  for (const id of ids) {
    state = changeFitting(state,'source',id);
    const scene = buildLuminaireScene(state,pose);
    assert.deepEqual(scene.sources[0].p,initial.sources[0].p);
    assert.deepEqual(scene.crown,initial.crown);
    assert.equal(state.install,130);
    assert.equal(state.hours,14);
    const cup = pose.meshes.find(m => m.name.includes('Clear_optical'));
    const rim = Math.min(...cup.v.filter((_,i)=>i%3===2))/10000+scene.zShift;
    near(scene.sources[0].p[2]-rim,.07);
    near(scene.sources[0].w,customE27[id].emitterDiameter/1000);
    assert.equal(sourceFit('e27',id).ok,false);
    const body = customE27Body(customE27[id]);
    const size = new T.Box3().setFromObject(body).getSize(new T.Vector3());
    assert.ok(Math.abs(size.x-customE27[id].size[0]/1000)<.001);
    assert.ok(size.z>=.144 && size.z<.160);
  }
  assert.equal(sourceFit('bellE27','mfE27_25').ok,false);
});

test('the shade keeps a tall tapered bell profile independently of the 70mm recess', () => {
  const shell=pose.meshes.find(m=>m.name.includes('Petal_shade'));
  const points=Array.from({length:shell.v.length/3},(_,i)=>shell.v.slice(i*3,i*3+3).map(v=>v/10));
  const zs=points.map(p=>p[2]), minZ=Math.min(...zs), maxZ=Math.max(...zs);
  const xs=points.map(p=>p[0]), width=Math.max(...xs)-Math.min(...xs);
  const height=maxZ-minZ;
  assert.ok(height/width>.9, `Flattened shade: height ${height}, width ${width}`);
  const top=points.filter(p=>p[2]>=minZ+height*.8);
  const bottom=points.filter(p=>p[2]<=minZ+height*.25);
  const radius=items=>Math.max(...items.map(p=>Math.hypot(p[0],p[1])));
  assert.ok(radius(top)<radius(bottom)*.7, 'The neck must visibly narrow relative to the lower bell');
  const carrier=pose.meshes.find(m=>m.name.includes('E27_drop_tube'));
  assert.ok(carrier, 'The lower lamp socket needs an internal support');
  const tubeBottom=Math.min(...carrier.v.filter((_,i)=>i%3===2))/10;
  near(tubeBottom,pose.sources[0].center[2]+158.3);
});

test('compact shade follows a 25 degree full cone and houses the socket in its adapter', () => {
  const checks=JSON.parse(readFileSync(new URL('../design/bellflower/taper-checks.json',import.meta.url)));
  near(checks.opening_full_deg,25);
  assert.ok(checks.adapter_min_z_mm < checks.socket_bottom_z_mm);
  assert.ok(checks.socket_top_z_mm < checks.adapter_max_z_mm);
  assert.ok(checks.shell_width_mm>190 && checks.shell_width_mm<210);
  const shell=pose.meshes.find(m=>m.name.includes('Petal_shade'));
  const points=Array.from({length:shell.v.length/3},(_,i)=>shell.v.slice(i*3,i*3+3).map(v=>v/10));
  const slope=Math.tan(12.5*Math.PI/180);
  const cone=points.filter(p=>p[2]>=3&&p[2]<175);
  const intercepts=cone.map(p=>Math.hypot(p[0],p[1])+p[2]*slope);
  const inner=Math.min(...intercepts),outer=Math.max(...intercepts);
  // Tessellation need not put an outer-skin vertex in every height band.
  // Both conical skins must follow parallel generators of the specified slope.
  assert.ok(outer-inner>4.6 && outer-inner<5.0);
  assert.ok(intercepts.every(k=>Math.min(Math.abs(k-inner),Math.abs(k-outer))<.2));
});

test('custom E27 photons and mains consumption share one hypothesis and never count the driver twice', () => {
  const counts=[48,96,144];
  for (const [i,id] of ids.entries()) {
    const s=normalizeFitting({model:'bell01v6',source:id,dim:30,driverEfficiency:50});
    const out=lightOutput(s,1),budget=sourceBudget(s,1,.5);
    near(budget.wallW,counts[i]*2.67*.055/.9);
    assert.deepEqual(out.fluxes,budget.fluxes);
    near(out.fluxes[1],counts[i]*.42*.9*.9);
    assert.deepEqual(out.curves,[60,60,60]);
    assert.equal(budget.sinkC,null);
    assert.equal(s.dim,100);
    const off=changeFitting(s,'enabled',false);
    near(sourceBudget(off,1).wallW,0);
    assert.ok(lightOutput(off,1).fluxes.every(f=>f===0));
  }
});

test('all three E27 variants illuminate the same leaves with increasing light and closed photon budgets', () => {
  let previous=0;
  for (const id of ids) {
    const s=normalizeFitting({model:'bell01v6',source:id,plant:'monstera',plantSize:40,
      plantOffset:0,install:100,lampDistance:null,windowWeather:'off'});
    const result=calculateLuminaire(s,buildLuminaireScene(s,pose),16384);
    const metric=result.metrics[result.middle];
    assert.ok(Number.isFinite(metric.mean) && metric.mean>previous,`${id}: ${metric.mean}`);
    previous=metric.mean;
    for (const m of result.metrics) {
      const sum=['target','room','screen','housing','residual'].reduce((v,k)=>v+m.budget[k],0);
      assert.ok(Math.abs(sum-1)<.001,`${id}: photon budget ${sum}`);
    }
  }
});
