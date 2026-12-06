// Cree CLJ-DS71 rev1B, p.4–5: 55mA, 2.67V, 4000K/CRI90,
// typical reference PPF 0.42 µmol/s (manufacturer derives it from lumens).
export const podModules=Object.fromEntries([[12,72],[24,144],[36,216]].map(([label,count])=>['podLED'+label,{
 name:`Стручок · ${label} Вт · ${count} LED · проект`,type:'panel',technology:'pod-led',
 mounts:['podRail'],size:[10,900,1.6],emitterSize:[2.8,900],ledCount:count,
 watts:count*2.67*.055/.9,ledWatts:count*2.67*.055,
 ppfLevels:[.85,.9,.95].map(k=>count*.42*k),dimmable:false,prototype:true,
 url:'./design/pod1000/README.md',
 evidence:`${count} Cree JB2835BWT-G-U40EAHGRO-N00A0001, 4000 K, CRI ≥90, 55 мА. Мощность из сети включает 90% КПД питания. PPF до кассеты: справочный поток LED × 85 / 90 / 95% на температурные и технологические потери. Кассета и корпус трассируются отдельно. Световой выход 900 мм, источник шириной 2,8 мм — консервативная непрерывная аппроксимация. Охлаждение, питание и оптика — проектные; измерений нет.`,
} ]));
