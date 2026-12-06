import {podLinneaResults} from '../data/pod-linnea-results.js';
import {podModules} from '../data/pod1000.js';
import {podLinneaModules} from '../data/pod-linnea.js';
import {luminaires} from '../data/luminaires.js';
export function renderPodComparison(state){
 const power=state.source.match(/(12|24|36)$/)?.[1]??'24',old=podModules['podLED'+power],newSource=podLinneaModules['podLinnea'+power],q=id=>document.getElementById('lm-pod-'+id);
 const f=v=>v.toLocaleString('ru-RU',{maximumFractionDigits:1});
 q('compare-power').textContent=`Оба комплекта: ${f(old.watts)} Вт из сети. PPF до оптики: старая плата ${f(old.ppfLevels[1])}, новая ${f(newSource.ppfLevels[1]*3)} мкмоль/с. Новая плата — 72 LED при ≈${f(newSource.currentMA)} мА.`;
 q('compare-rows').replaceChildren(...[['old30','Старая 30°'],['linnea','LINNEA без решётки¹'],['linneaCutoff','LINNEA + решётка ≤30°']].map(([id,label])=>{
  const r=podLinneaResults[id],row=document.createElement('tr'),flux=id==='old30'?old.ppfLevels[1]:newSource.ppfLevels[1]*3;
  for(const text of [label,f(100*(r.budget.lens+r.budget.housing))+'%',f(flux*(r.budget.target+r.budget.spill+r.budget.other_escape))]){const cell=document.createElement('td');cell.textContent=text;row.append(cell);}return row;
 }));
 // A 30-degree FWHM lens still emits outside 30 degrees.
 q('compare-power').textContent+=' ¹ Без решётки свет выходит и шире 30°. Расчёт с аппроксимацией диаграммы и равномерной выходной апертурой; реальная near-field диаграмма неизвестна.';
 const pendant=luminaires[state.model].install!==null;
 for(const [id,model,source,optic] of [['old-link',pendant?'podPendant':'podFloor','podLED'+power,'cutoff'],['linnea-link',pendant?'podLinneaPendant':'podLinneaFloor','podLinnea'+power,'linneaCutoff']]){
  const url=new URL(location.href);for(const [k,v]of Object.entries({model,source,podOptic:optic,podBeam:30}))url.searchParams.set(k,v);q(id).href=url.href;
 }
}
