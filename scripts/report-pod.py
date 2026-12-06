"""Quantitative plots from transport data, independent of render brightness."""
from pathlib import Path
import json, math
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Rectangle
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'design/pod1000'
d=json.loads((OUT/'optics-results.json').read_text())
rows=[r for r in d['results'] if r['model']=='podFloor' and r['rays']==262144]
labels={'original':'Без кассеты','cutoff':'Чёрная кассета','lens':'Линза + кассета (гипотеза)'}
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10})
fig,axs=plt.subplots(2,3,figsize=(12,11),layout='constrained')
for ax,r in zip(axs.flat,rows):
 m=r['map']; a=np.asarray(m['ppfd']).reshape(m['ny'],m['nx'])
 im=ax.imshow(a,extent=[-50,50,-100,100],origin='lower',vmin=0,vmax=300,cmap='viridis',interpolation='nearest')
 ax.add_patch(Rectangle((-20,-50),40,100,fill=False,edgecolor='white',linewidth=1.5,linestyle='--'))
 ax.set_title(f"{r['podBeam']}° · {labels[r['podOptic']]}\nСреднее в цели {r['mean_target_ppfd']:.1f}"); ax.set_xlabel('Поперёк щели, см')
for ax in axs[:,0]:ax.set_ylabel('Вдоль щели, см')
fig.colorbar(im,ax=list(axs.flat),label='PPFD, мкмоль/(м²·с)',shrink=.8)
fig.suptitle('Стручок 1000 · одинаковые 23,5 Вт и 54,4 мкмоль/с до оптики\nПлоскость в 35 см от LED; контур — цель 40 × 100 см')
fig.savefig(OUT/'ppfd-comparison.png',dpi=180); plt.close(fig)
fig,ax=plt.subplots(figsize=(11,6),layout='constrained'); left=np.zeros(len(rows))
for key,label,color in [('target','В цель','#628052'),('spill','Вне цели на плоскости','#c8ae77'),('absorption','Поглощение и потери','#6f7378'),('other_escape','Прочий выход','#a7bac7')]:
 vals=np.array([r['budget'][key]*100 for r in rows]); ax.barh(range(len(rows)),vals,left=left,label=label,color=color)
 for i,v in enumerate(vals):
  if v>4:ax.text(left[i]+v/2,i,f'{v:.1f}%',ha='center',va='center')
 left+=vals
ax.set_yticks(range(len(rows)),[f"{r['podBeam']}° · {labels[r['podOptic']]}" for r in rows]);ax.set_xlim(0,100);ax.invert_yaxis();ax.set_xlabel('% потока LED до оптики');ax.legend(loc='upper center',bbox_to_anchor=(.5,-.12),ncol=2)
fig.savefig(OUT/'photon-budget.png',dpi=180);plt.close(fig)
config=json.loads((OUT/'parameters-v05.json').read_text());bounds={str(v['beam_limit_full_deg']):2*math.degrees(math.atan((v['cassette_aperture_mm']/2+config['emitter_width_mm']/2)/v['cassette_depth_mm'])) for v in config['variants']}
convergence=[]
for r in d['results']:
 if r['rays']!=262144:continue
 lo=next(x for x in d['results'] if x['model']==r['model'] and x['podBeam']==r['podBeam'] and x['podOptic']==r['podOptic'] and x['rays']==65536)
 convergence.append(dict(model=r['model'],beam=r['podBeam'],optic=r['podOptic'],target_difference_pp=100*(r['budget']['target']-lo['budget']['target']),ppfd_relative_difference=abs(r['mean_target_ppfd']-lo['mean_target_ppfd'])/r['mean_target_ppfd']))
(OUT/'convergence.json').write_text(json.dumps({'analytical_full_transverse_bounds_deg':bounds,'comparisons':convergence},indent=2)+'\n')
lines=['# Стручок 1000 · широкая щель, кассеты 30° и 50°','']
for beam in [30,50]:
 lines.append(f'**{beam}°:** [вертикально](https://barsuchiha.github.io/Phyto-beam-explorer/models.html?model=podFloor&source=podLED24&podOptic=cutoff&podBeam={beam}) · [горизонтальный подвес](https://barsuchiha.github.io/Phyto-beam-explorer/models.html?model=podPendant&source=podLED24&podOptic=cutoff&podBeam={beam})')
lines+=['','Корпус длиной 1000 мм, наружная щель 940 × 42 мм, две общие поворотные скобы с межосевым расстоянием 700 мм. Обе установки имеют переключение 30° / 50°, трёх мощностей и трёх режимов оптики. В каждом STEP установлена только одна выбранная кассета.','',
'## Геометрия двух вариантов','',
'| Проектный пучок | Проход кассеты | Глубина от LED | Геометрическая граница полного поперечного угла |','|---|---:|---:|---:|']
for v in config['variants']:
 b=v['beam_limit_full_deg'];lines.append(f"| {b}° | {v['cassette_aperture_mm']} мм | {v['cassette_depth_mm']} мм | {bounds[str(b)]:.2f}° |")
lines+=['','Проход кассеты 30° увеличен с 4 до 6 мм; глубина увеличена до 17 мм, чтобы сохранить узкий пучок. Для 50° проход шире — 10,4 мм. Наружная щель корпуса у обоих вариантов одинаковая, 42 мм. Верхняя граница рассчитана как `2 atan((половина прохода + половина ширины LED) / глубина)` при ширине источника не более 2,8 мм. Это поперечный угол длинной полосы, не круглый конус.','',
'Предел относится к идеальному поглощению стенок; отражение настоящего покрытия даёт слабые хвосты за границей. Режим без кассеты угла не ограничивает. Линза — неподтверждённая гипотеза профиля 20° FWHM с 85% пропускания и прежним выходным габаритом. Реальная линза, её апертура, яркость/этандю и размеры ещё требуют выбора и проверки.','',
'## Сравнение при одинаковой мощности','',
'144 LED, 23,50 Вт из сети, 54,432 мкмоль/с до корпуса и оптики. Смена кассеты или режима не повышает поток LED. Начальные 15% потерь гипотетической линзы включены один раз. Цель 40 × 100 см в 35 см от LED, без комнаты, окна и листьев. Это поток на опорную плоскость, а не поглощение настоящими листьями. В примерочной растения, окно и тени рассчитываются отдельно.','',
'| Вариант | Режим | В цель | На плоскость вне цели | Потери внутри | Средний PPFD в цели |','|---|---|---:|---:|---:|---:|']
for r in rows:lines.append(f"| {r['podBeam']}° | {labels[r['podOptic']]} | {100*r['budget']['target']:.1f}% | {100*r['budget']['spill']:.1f}% | {100*r['budget']['absorption']:.1f}% | {r['mean_target_ppfd']:.1f} |")
lines+=['','Чёрная кассета сужает свет за счёт поглощения. Она не заменяет эффективную коллимирующую оптику. Приёмник поворачивается вместе со сборкой: вертикальная и горизонтальная установки сравниваются на одинаковой плоскости.','', '![Общая шкала PPFD](ppfd-comparison.png)','![Баланс фотонов](photon-budget.png)','',
'## Кастомная LED-линейка','',
'Источник: [Cree J Series 2835 Horticulture, CLJ-DS71 rev1B, стр. 4–5](https://downloads.cree-led.com/files/ds/j/JSeries-2835-3V-Horticulture.pdf). Приняты 4000 K, CRI ≥90, 55 мА, тип. 2,67 В, справочный PPF 0,42 мкмоль/с на LED при 25 °C. Изготовитель выводит PPF из люменов; это не измерение готовой платы.','',
'| Вариант | LED | На LED, Вт | Из сети, Вт при общем КПД 90% | PPF до кассеты: низкий / базовый / высокий, мкмоль/с |','|---|---:|---:|---:|---:|']
for name,count in [(12,72),(24,144),(36,216)]:lines.append(f'| ≈{name} Вт | {count} | {count*2.67*.055:.2f} | {count*2.67*.055/.9:.2f} | {count*.42*.85:.2f} / {count*.42*.9:.2f} / {count*.42*.95:.2f} |')
lines+=['','Плата 900 × 10 × 1,6 мм, один ряд LED, усреднённый в трассировке полоской 900 × 2,8 мм. Проект питания: группы по 8 LED последовательно, 9 / 18 / 27 ветвей с отдельной стабилизацией тока 55 мА; типичное напряжение группы 21,36 В. Предварительно — внешний изолированный источник 24 В с токовыми каналами. Реальные компоненты питания и охлаждение не выбраны; 90% — допущение общего КПД, диммирование не заявлено. Диапазон PPF 85 / 90 / 95% справочного значения — сценарии, не доверительный интервал. Температура корпуса не рассчитана.','',
'## Проверки и исходные файлы','',
f'Трассировка 65536 → 262144 лучей: максимальное относительное изменение среднего PPFD {100*max(x["ppfd_relative_difference"] for x in convergence):.2f}%. Баланс включает цель, прочую плоскость, поглощение, прочий выход и остаток; вне карты лучи не отбрасываются. Численная сходимость не устраняет неопределённость материалов и линзы.','',
'[Допущения](ASSUMPTIONS.md) · [Сходимость и угловые границы](convergence.json) · [CSV](optics-results.csv) · [Сырые данные и карты](optics-results.json) · [Пересечения кассет](cassette-checks.json) · [Проверки креплений](assembly-checks-v02.json)','']
for beam in [30,50]:lines.append(f'**STEP {beam}°:** [вертикальная сборка](Pod_1000_vertical_stand_optical_v05_{beam}deg.step) · [подвес](Pod_1000_horizontal_suspension_optical_v05_{beam}deg.step)')
lines+=['','[Общее крепление](Universal_mount.step) · [Редактируемая сцена Blender 5.3](pod-study.blend). Иллюстрация показывает кассету 30°. Числа получены скриптом `scripts/analyze-pod.mjs`, а не яркостью рендера; графики — `scripts/report-pod.py`, CAD — `scripts/import-pod.py`. Предыдущие STEP v03/v04 сохранены как история.','', '![Две установки, иллюстрация](mounting-study.png)']
p=OUT/'reflectance-sensitivity.json'
if p.exists():
 study=json.loads(p.read_text());lines+=['','## Чувствительность к отражению покрытия','','65536 лучей, непрозрачные детали рассеивают по Ламберту 3% или 8% попавшего потока. Это сценарии, не паспорт конкретной краски.','','| Кассета | Отражение | Режим | За пределами выбранного угла, % LED | % вышедшего потока |','|---|---:|---|---:|---:|']
 for r in study['results']:lines.append(f"| {r['podBeam']}° | {r['reflectance']*100:.0f}% | {r['podOptic']} | {r['outsideLimit_fraction_of_LED']*100:.3f}% | {r['outsideLimit_fraction_of_escape']*100:.3f}% |")
 lines+=['','[Данные проверки покрытия](reflectance-sensitivity.json). Для изготовленного светильника нужны допустимый уровень боковой засветки, реальное покрытие/линза и измерение диаграммы.']
(OUT/'README.md').write_text('\n'.join(lines)+'\n')
