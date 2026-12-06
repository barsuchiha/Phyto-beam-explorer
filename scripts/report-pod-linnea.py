"""Standalone numerical report for equal-wall-power LINNEA comparison."""
from pathlib import Path
import json,math
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Rectangle
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'design/pod1000/linnea30';d=json.loads((OUT/'results.json').read_text());rows=[r for r in d['results'] if r['rays']==262144 and r['id']!='linneaCutoffPendant']
labels={'old30':'Прежняя чёрная кассета 30°','linnea':'Три LINNEA · без решётки','linneaCutoff':'Три LINNEA + решётка ≤30°'}
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10})
fig,axs=plt.subplots(1,3,figsize=(12,6),layout='constrained')
for ax,r in zip(axs,rows):
 a=np.array(r['map']['ppfd']).reshape(100,100);im=ax.imshow(a,extent=[-50,50,-100,100],origin='lower',vmin=0,vmax=300,cmap='viridis',interpolation='nearest');ax.add_patch(Rectangle((-20,-50),40,100,fill=False,edgecolor='white',linestyle='--'));ax.set_title(labels[r['id']]+f"\nСреднее в цели {r['meanPPFD']:.1f}");ax.set_xlabel('Поперёк щели, см')
axs[0].set_ylabel('Вдоль щели, см');fig.colorbar(im,ax=list(axs),label='PPFD, мкмоль/(м²·с)',shrink=.8);fig.suptitle('Одинаковые 23,496 Вт из сети · PPF плат пересчитан\nЦель 40 × 100 см, 35 см от исходной плоскости LED · модель, не измерение');fig.savefig(OUT/'ppfd-comparison.png',dpi=180);plt.close(fig)
fig,ax=plt.subplots(figsize=(11,4),layout='constrained');left=np.zeros(3)
for key,label,color in [('target','В цель','#628052'),('spill','Вне цели на плоскости','#c8ae77'),('lens','Потери линз','#86b7c8'),('housing','Корпус и решётка','#777777'),('other_escape','Иной выход','#bfbfbf')]:
 vals=np.array([r['budget'][key]*100 for r in rows]);ax.barh(range(3),vals,left=left,label=label,color=color)
 for i,v in enumerate(vals):
  if v>4:ax.text(left[i]+v/2,i,f'{v:.1f}%',ha='center',va='center')
 left+=vals
ax.set_yticks(range(3),[labels[r['id']] for r in rows]);ax.invert_yaxis();ax.set_xlim(0,100);ax.set_xlabel('% PPF соответствующей платы ДО оптики');ax.legend(loc='upper center',bbox_to_anchor=(.5,-.17),ncol=3);fig.savefig(OUT/'photon-budget.png',dpi=180);plt.close(fig)
convergence=[]
for r in rows:
 low=next(x for x in d['results'] if x['id']==r['id'] and x['rays']==65536);convergence.append(dict(id=r['id'],ppfd_relative_difference=abs(r['meanPPFD']-low['meanPPFD'])/r['meanPPFD']))
maxdiff=max(r['ppfd_relative_difference'] for r in convergence);old,new=rows[0],rows[2];ol=old['budget']['housing'];nl=new['budget']['housing']+new['budget']['lens'];gain=new['meanPPFD']/old['meanPPFD'];tol=2*math.degrees(math.atan(5.2/19.8))
(OUT/'convergence.json').write_text(json.dumps({'comparisons':convergence,'nominal_full_angle_bound':2*math.degrees(math.atan(5/20)),'example_tolerance_bound':tol},indent=2)+'\n')
base='https://barsuchiha.github.io/Phyto-beam-explorer/models.html?'
lines=['# Стручок с тремя LINNEA-GC2-30 · расчётный прототип','',
f'[Стойка с решёткой]({base}model=podLinneaFloor&source=podLinnea24&podOptic=linneaCutoff) · [Подвес с решёткой]({base}model=podLinneaPendant&source=podLinnea24&podOptic=linneaCutoff) · [Линзы без решётки]({base}model=podLinneaFloor&source=podLinnea24&podOptic=linnea) · [Прежняя кассета 30°]({base}model=podFloor&source=podLED24&podOptic=cutoff&podBeam=30)','',
'## Результат при одинаковом потреблении','',
f'В данной модели при 23,496 Вт из сети новая конструкция с решёткой даёт **в {gain:.2f} раза** больший средний PPFD в той же цели. Потери внутри снижаются с {ol*100:.1f}% до {nl*100:.1f}% PPF соответствующих плат — на {(ol-nl)*100:.1f} процентного пункта, или {(ol-nl)/ol*100:.1f}% относительно прежней доли потерь. Это всё ещё высокие потери: линза 28° FWHM имеет широкие хвосты, а строгая геометрическая отсечка поглощает их и часть основного пучка.','',
'Условия: цель 40 × 100 см в 35 см от исходной плоскости LED. Новая выходная плоскость линзы находится на 15,201 мм ближе к цели; сдвиг учтён. Комната и листья исключены из этого сравнения. В интерактивной комнате листья, тени и окно считаются отдельно. Поток плат не приравнивался: при повышенном токе новые 72 LED имеют иной PPF.','',
'| Вариант | Из сети, Вт | PPF до оптики | Потери линзы | Потери корпуса/отсечки | Выход из светильника, мкмоль/с | Средний PPFD в цели |','|---|---:|---:|---:|---:|---:|---:|']
for r in rows:lines.append(f"| {labels[r['id']]} | {r['wallW']:.3f} | {r['sourcePPF']:.2f} | {r['budget']['lens']*100:.1f}% | {r['budget']['housing']*100:.1f}% | {r['escapePPF']:.2f} | {r['meanPPFD']:.1f} |")
lines+=['','Доли потерь — от PPF соответствующей платы до оптики. Выход включает и свет вне целевой области. На растение эти цифры напрямую не переносятся.','', '![Общая шкала PPFD](ppfd-comparison.png)','![Баланс фотонов](photon-budget.png)','',
'## Что изменено в CAD','',
'- Корпус длиной 1000 мм сохранён, щель расширена до 50 мм. Три габаритных конверта LINNEA-GC2-30 по 283,6 × 43 × 15,2 мм занимают 850,8 мм, симметрично относительно середины корпуса.','- Три отдельные платы 280 × 24 × 1,6 мм, по 24 LED. На каждой — проектные 3 ветви по 8 LED; всего 9 отдельно регулируемых токовых ветвей. Предварительно внешний изолированный источник 36 В и понижающие токовые каналы; модели и КПД компонентов не подтверждены.','- Съёмная поглощающая решётка: 7 проходов по 5 мм, 8 стенок по 1 мм, глубина 20 мм. Номинальная полная граница поперечного угла `2 atan(5/20) = 28,07°`. При проходе 5,2 мм и глубине 19,8 мм — '+f'{tol:.2f}°'+'. Это пример чувствительности, не назначенные производственные допуски.','- Решётка ограничивает угол физическим пересечением CAD, а не обнулением яркости за ±15°. Без решётки LINNEA не ограничивает весь свет углом 30°.','- Две общие поворотные скобы и обе установки сохранены. Объёмных пересечений решётки с базовыми деталями нет. Точные клипсы, фиксация плат, масса и охлаждение требуют разработки.','',
'**CAD линз — только габаритные конверты.** Их внутренние оптические поверхности не воспроизведены. Точное расположение 24 LED и посадок под клипсы нужно сверить с механическим CAD LEDiL перед разводкой платы; эти STEP не являются производственными файлами.','',
'## Пересчёт платы','',
'Данные [Cree CLJ-DS71 rev1B, стр.4–6](https://downloads.cree-led.com/files/ds/j/JSeries-2835-3V-Horticulture.pdf): 4000 K CRI ≥90, справочный PPF 0,42 мкмоль/с при 55 мА и тип. 2,67 В. PPF изготовитель выводит из люменов. Для иных токов принята интерполяция оцифрованных точек графиков тока, напряжения и относительного потока. Это предварительная оценка, не паспортные точки готовой платы.','',
'| Комплект, Вт из сети | LED | Ток LED, мА | Тип. напряжение LED, В | Тип. напряжение ветви 8 LED, В | PPF до линз, базовый |','|---|---:|---:|---:|---:|---:|']
# Exported electrical points are supplied by the owning JS model, not duplicated fits.
points=json.loads((OUT/'electrical.json').read_text())
for r in points:lines.append(f"| {r['totalWallW']:.3f} | 72 | {r['currentMA']:.1f} | {r['voltage']:.3f} | {8*r['voltage']:.2f} | {r['ppf']:.2f} |")
lines+=['','Общий КПД внешнего питания и токовых каналов принят 90%. Сценарии PPF 80 / 90 / 100% справочного потока учитывают неопределённость графиков и нагрева, не являются доверительным интервалом. Тепловой расчёт, драйвер и допустимые температуры в корпусе не подтверждены. Более высокий ток даёт меньшую эффективность LED, чем увеличение их количества при прежнем токе.','',
'## Как представлена реальная линза','',
'[LEDiL, даташит F17167, стр.1,4,10](https://www.ledil.com/data/prod/Linnea/17167/17167-ds.pdf): для семейства J Series 2835 — симуляция 28° FWHM, 56/58° FWTM и 94% эффективности. Подтверждения именно нашего horticulture артикула нет. Диаграмма здесь — нормированная гладкая осесимметричная аппроксимация 28/57°, подогнанная по двум уровням; **не импортированная IES и не трассировка внутренних поверхностей линзы**.','',
'Неизвестна связь между точкой выхода и направлением луча. Принято равномерное независимое излучение по выходной апертуре 43 мм. Поэтому выигрыш — результат указанной модели, а не обещание эффективности реальной сборки. Получение near-field ray file или измерение прототипа может изменить результат. Потери линзы 6% применены один раз. В таблице ниже проверены более узкая область выхода и более широкая/узкая диаграмма.','',
'| Сценарий | Ширина выхода | FWHM / FWTM | Передача линзы | Отражение стенок | Средний PPFD | За ±15°, % PPF LED |','|---|---:|---|---:|---:|---:|---:|']
for i,r in enumerate(d['sensitivity']):lines.append(f"| {i+1} | {r['width']} мм | {r['fwhm']} / {r['fwtm']}° | {100*r['transmission']:.0f}% | {100*r['reflectance']:.0f}% | {r['meanPPFD']:.1f} | {100*r['budget']['outside30']:.3f}% |")
lines+=['','Сценарии отражения 3/8% — идеализированное ламбертово рассеяние всех непрозрачных деталей, не измеренная краска. Даже слабое отражение нарушает буквальное отсутствие света за 30°. Для изделия нужно определить допустимую засветку и измерить диаграмму. Во всех приведённых сценариях средний PPFD выше прежней кассеты при той же мощности, но этим не подтверждается точный коэффициент выигрыша.','',
'## Проверки и файлы','',
f'65536 → 262144 лучей: максимальное относительное изменение среднего PPFD {maxdiff*100:.2f}%. При идеальном поглощении для новой решётки максимальный наблюдавшийся полный поперечный угол {new["fullMaxAngle"]:.2f}°, доля за ±15° равна нулю в выборке. Независимая геометрическая граница 28,07°. Баланс включает цель, остальную плоскость, линзу, корпус/решётку, иной выход и остаток; максимальная ошибка замыкания '+f'{max(abs(r["budgetSum"]-1) for r in d["results"]+d["sensitivity"]):.2e}'+'.','',
'[STEP: стойка](podLinneaFloor_3xLINNEA_30deg.step) · [STEP: подвес](podLinneaPendant_3xLINNEA_30deg.step) · [Параметры](parameters.json) · [Проверки сборки](assembly-checks.json)','',
'[Допущения](ASSUMPTIONS.md) · [Сырые данные и карты](results.json) · [CSV](results.csv) · [Сходимость](convergence.json) · [Электрические рабочие точки](electrical.json)','',
'[Редактируемая сцена Blender 5.3](pod-linnea-study.blend) — иллюстрация старой и новой конструкции, не фотометрия. Расчёт: `scripts/analyze-pod-linnea.mjs`; CAD: `scripts/import-pod-linnea.py`; диаграммы: `scripts/report-pod-linnea.py`.','',
'![Старая и новая конструкция, иллюстрация](cad-comparison.png)']
(OUT/'README.md').write_text('\n'.join(lines)+'\n')
