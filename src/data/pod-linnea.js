// Preliminary electrical interpolation of Cree CLJ-DS71 rev1B p.6 graphs.
// This is not a guaranteed operating point or a production PCB layout.
const currentVoltage=[[25,2.625],[55,2.67],[80,2.71],[120,2.757],[160,2.8],[200,2.84],[320,3.015],[480,3.18]];
const currentFlux=[[25,.5],[55,1],[80,1.43],[120,2.13],[160,2.8],[200,3.43],[320,5.2],[480,7.5]];
function interpolate(rows,x){const i=Math.max(0,rows.findIndex((r,j)=>j<rows.length-1&&x<=rows[j+1][0]));const [a,b]=[rows[i],rows[i+1]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}
export function linneaOperatingPoint(totalWallW){
 let lo=25,hi=200;const totalLEDW=totalWallW*.9;
 for(let k=0;k<50;k++){const m=(lo+hi)/2;if(72*m/1000*interpolate(currentVoltage,m)>totalLEDW)hi=m;else lo=m;}
 const currentMA=(lo+hi)/2,voltage=interpolate(currentVoltage,currentMA),relativeFlux=interpolate(currentFlux,currentMA);
 return {currentMA,voltage,relativeFlux,totalLEDW,totalWallW};
}
export const podLinneaModules=Object.fromEntries([[12,72],[24,144],[36,216]].map(([label,oldCount])=>{
 const wallW=oldCount*2.67*.055/.9,point=linneaOperatingPoint(wallW);
 return ['podLinnea'+label,{name:`LINNEA · комплект ≈${label} Вт · 3 платы × 24 LED`,type:'panel',technology:'pod-linnea',mounts:['podLinneaRail'],size:[24,280,1.6],emitterSize:[43,283.6],ledCount:24,watts:wallW/3,ledWatts:point.totalLEDW/3,...point,
 ppfLevels:[.8,.9,1].map(k=>24*.42*point.relativeFlux*k),dimmable:false,prototype:true,url:'./design/pod1000/linnea30/README.md',
 evidence:`Три платы по 24 Cree J Series 2835 4000 K CRI ≥90. Здесь мощность/PPF указаны для ОДНОЙ платы; комплект состоит из трёх. Рабочая точка ≈${point.currentMA.toFixed(1)} мА, ${point.voltage.toFixed(3)} В на LED: интерполяция графиков Cree, не замер. Общий КПД питания принят 90%. PPF до линз: справочные 0,42 × относительный поток × 80/90/100%; диапазон сценарный. Производственная разводка, посадка клипс и охлаждение не подтверждены.`}];
}));
