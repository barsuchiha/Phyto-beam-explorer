"""Standalone quantitative figures from raw transport, not from rendered pixels."""
from pathlib import Path
import json,math
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Rectangle
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'design/pod1000'
d=json.loads((OUT/'optics-results.json').read_text());rows=[r for r in d['results'] if r['model']=='podFloor' and r['rays']==262144]
labels={'original':'Исходная щель','cutoff':'Поглощающая отсечка','lens':'Линза + отсечка\nнеподтверждённая гипотеза'}
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10})
fig,axs=plt.subplots(1,3,figsize=(11,6),layout='constrained')
for ax,r in zip(axs,rows):
 m=r['map'];a=np.asarray(m['ppfd']).reshape(m['ny'],m['nx'])
 im=ax.imshow(a,extent=[-50,50,-100,100],origin='lower',vmin=0,vmax=300,cmap='viridis',interpolation='nearest')
 ax.add_patch(Rectangle((-20,-50),40,100,fill=False,edgecolor='white',linewidth=1.5,linestyle='--'))
 ax.set_title(labels[r['podOptic']]+f"\nСреднее в цели {r['mean_target_ppfd']:.1f}");ax.set_xlabel('Поперёк щели, см')
axs[0].set_ylabel('Вдоль щели, см');fig.colorbar(im,ax=axs,label='Расчётный PPFD, мкмоль/(м²·с)',shrink=.82)
fig.suptitle('Стручок 1000 · одинаковые 23,5 Вт и 54,4 мкмоль/с до оптики\nПлоскость в 35 см от LED; белый контур — цель 40 × 100 см',fontsize=12)
fig.savefig(OUT/'ppfd-comparison.png',dpi=180);plt.close(fig)
fig,ax=plt.subplots(figsize=(10,4),layout='constrained');left=np.zeros(3)
for key,label,color in [('target','В целевую область','#628052'),('spill','На плоскость вне цели','#c8ae77'),('absorption','Поглощение и потери','#6f7378'),('other_escape','Прочий выход','#a7bac7')]:
 vals=np.array([r['budget'][key]*100 for r in rows]);ax.barh(range(3),vals,left=left,label=label,color=color)
 for i,v in enumerate(vals):
  if v>4:ax.text(left[i]+v/2,i,f'{v:.1f}%',ha='center',va='center',color='white' if key in ['target','absorption'] else 'black')
 left+=vals
ax.set_yticks(range(3),[labels[r['podOptic']] for r in rows]);ax.set_xlim(0,100);ax.invert_yaxis();ax.set_xlabel('% потока LED до оптики');ax.legend(loc='upper center',bbox_to_anchor=(.5,-.15),ncol=2);ax.set_title('Сужение пучка может превращать свет во внутренние потери')
fig.savefig(OUT/'photon-budget.png',dpi=180);plt.close(fig)
# An analytical guard independent of sampled exit-angle extrema.
bound=2*math.degrees(math.atan((5.2+1.4)/14.5))
tolerance=2*math.degrees(math.atan((5.3+1.4)/14.4))
convergence=[]
for r in d['results']:
 if r['rays']!=262144:continue
 lo=next(x for x in d['results'] if x['model']==r['model'] and x['podOptic']==r['podOptic'] and x['rays']==65536)
 convergence.append(dict(model=r['model'],optic=r['podOptic'],target_difference_pp=100*(r['budget']['target']-lo['budget']['target']),ppfd_relative_difference=abs(r['mean_target_ppfd']-lo['mean_target_ppfd'])/r['mean_target_ppfd']))
(OUT/'convergence.json').write_text(json.dumps({'analytical_full_transverse_bound_deg':bound,'example_tolerance_bound_deg':tolerance,'comparisons':convergence},indent=2)+'\n')
lines=['# Стручок 1000 · расчёт света и кастомного модуля','',
 '[Вертикально в примерочной](https://barsuchiha.github.io/Phyto-beam-explorer/models.html?model=podFloor&source=podLED24&podOptic=cutoff) · [Горизонтальный подвес](https://barsuchiha.github.io/Phyto-beam-explorer/models.html?model=podPendant&source=podLED24&podOptic=cutoff)','',
 'Обе установки используют тот же метровый корпус и две общие поворотные скобы. В примерочной доступны три мощности и три оптических режима. Исходный эскиз сохранён, новая съёмная кассета добавлена отдельными CAD-телами. В итерации 50° щель корпуса расширена с 24 до 42 мм, проход кассеты — с 4 до 10,4 мм; глубина и все параметры LED сохранены.','',
 '## Что показал расчёт','',
 'Простая чёрная кассета ограничивает поперечный пучок ценой большого поглощения. Она не является эффективной готовой оптикой. Предварительная коллимация может улучшить результат, но реальная линза ещё не выбрана. Ни один результат здесь не подтверждает изготовленный светильник.','',
 '| Оптика | В цель | На плоскость вне цели | Потери внутри | Средний PPFD в цели |','|---|---:|---:|---:|---:|']
for r in rows:lines.append(f"| {labels[r['podOptic']].replace(chr(10),' ')} | {100*r['budget']['target']:.1f}% | {100*r['budget']['spill']:.1f}% | {100*r['budget']['absorption']:.1f}% | {r['mean_target_ppfd']:.1f} |")
lines+=['', 'Цель — прямоугольная область 40 × 100 см в 35 см от светящейся полоски, без окна, других листьев и отражений комнаты. Приёмник повёрнут вместе со светильником: вертикальная и горизонтальная установки дают практически одинаковый результат на своей опорной плоскости. Это не свет, поглощённый настоящими листьями. В интерактивной комнате листья, их тени и окно считаются отдельно.', '',
 'Доли относятся к PPF светодиодов **до** оптики и корпуса. Исходный поток 54,43 мкмоль/с для 144 LED; 23,50 Вт — расчётное потребление из сети. Смена оптики не повышает поток LED или мощность. Начальные 15% потерь гипотетической линзы включены в общий баланс один раз.','',
 '![Общая шкала PPFD](ppfd-comparison.png)','![Баланс фотонов](photon-budget.png)','',
 '## Угол ≤50°','',
 f'Кассета имеет внутренний проход 10,4 мм, источник шириной не более 2,8 мм и глубину 14,5 мм. Независимая геометрическая верхняя граница: `2 × atan((5,2 + 1,4) / 14,5)` = **{bound:.2f}°**. В трассировке 262144 лучей на вариант наибольший наблюдавшийся полный угол кассеты около {2*rows[1]["max_transverse_half_angle_deg"]:.2f}°. За ±25° вышло 0 весовых долей лучей в этой модели. Исходная щель такого ограничения не даёт.', '',
 f'Пример чувствительности размеров: проход 10,6 мм и глубина 14,4 мм дают предел {tolerance:.2f}°. Это пример допуска, не назначенные производственные допуски. Ограничение относится только к поперечному направлению и идеальному поглощению стенок. Реальные отражения, рассеяние на линзе, её выходная апертура и дефекты покрытия могут дать засветку за пределами 50°.', '',
 'Режим «линза 20° + отсечка» — нормированный косинусный профиль 20° FWHM и 85% пропускания с тем же габаритом выходного источника 2,8 × 900 мм. Это чувствительность к оптике, а не модель выбранной TIR-линзы. Возможность совместить такой поток, апертуру и диаграмму требует отдельной проверки яркости/этандю и размеров. Установка реальной линзы с более широким выходом потребует пересчёта кассеты.','',
 '## Кастомная LED-линейка','',
 'Источник данных: [Cree J Series 2835 Horticulture, CLJ-DS71 rev1B, стр. 4–5](https://downloads.cree-led.com/files/ds/j/JSeries-2835-3V-Horticulture.pdf). Приняты 4000 K, CRI ≥90, 55 мА, тип. 2,67 В и справочный PPF 0,42 мкмоль/с на LED при 25 °C. Сам изготовитель рассчитывает этот PPF из люменов; это не измерение готовой линейки.','',
 '| Обозначение | LED | На LED, Вт | Из сети, Вт при общем КПД 90% | PPF до кассеты, мкмоль/с |','|---|---:|---:|---:|---:|']
for name,count in [(12,72),(24,144),(36,216)]:lines.append(f'| ≈{name} Вт | {count} | {count*2.67*.055:.2f} | {count*2.67*.055/.9:.2f} | {count*.42*.85:.2f} / {count*.42*.9:.2f} / {count*.42*.95:.2f} |')
lines+=['',
 'Плата 10 × 900 мм; один продольный ряд LED, усреднённый в трассировке непрерывной полоской. Проектная схема питания: группы по 8 LED последовательно (тип. 21,36 В, максимум около 22,4 В по приведённому напряжению 2,8 В), 9 / 18 / 27 ветвей по 55 мА. Требуется стабилизация тока каждой ветви; прямое параллельное соединение строк без выравнивания тока не является предложенной схемой. Предварительная компоновка — внешний изолированный источник 24 В с токовыми каналами. Обозначения 12 / 24 / 36 Вт округлены. Модели источника питания, драйверов и линзы не выбраны; суммарные 90% — допущение, не гарантированный КПД компонентов. Диммирование не заявлено.','',
 f'Оценка теплового баланса для 24 Вт: на LED около 21,15 Вт. Если условно принять среднюю энергию фотона PAR 0,22 Дж/мкмоль и отнести весь поток к PAR, простая кассета оставляет внутри корпуса около {21.1464-54.432*(1-rows[1]["budget"]["absorption"])*.22:.1f} Вт, а гипотеза линзы — около {21.1464-54.432*(1-rows[2]["budget"]["absorption"])*.22:.1f} Вт. Потери внешнего питания около 2,35 Вт считаются отдельно. Это ориентир для следующего теплового расчёта, а не температура или подтверждение охлаждения CAD-профилем.','',
 '## Воспроизводимость и файлы','',
 '[Все допущения до расчёта](ASSUMPTIONS.md) · [Численная сходимость](convergence.json) · [CSV](optics-results.csv) · [Сырые данные и карты](optics-results.json). Баланс: попадание в цель + попадание на остальную плоскость + поглощение + иной выход + остаток. Во всех сценариях он замыкается до численной погрешности. Вне карты лучи остаются в категории засветки, а не отбрасываются.','',
 f'Проверка 65536 → 262144 лучей: максимальное относительное изменение среднего PPFD около {100*max(x["ppfd_relative_difference"] for x in convergence):.2f}%. Численная сходимость не уменьшает неопределённость линзы, PPF и материалов.','',
 '[Вертикальная сборка STEP v04](Pod_1000_vertical_stand_optical_v04.step) · [Подвес STEP v04](Pod_1000_horizontal_suspension_optical_v04.step) · [Общее крепление](Universal_mount.step) · [Проверка пересечений кассеты](cassette-checks.json) · [Исходные проверки креплений](assembly-checks-v02.json).','',
 '[Редактируемая сцена Blender 5.3](pod-study.blend) — геометрия и иллюстрация двух установок. Числа получены скриптом `scripts/analyze-pod.mjs`, а не из яркости рендера; карта и диаграмма строятся `scripts/report-pod.py`. Импорт CAD — `scripts/import-pod.py`.','',
 '![Иллюстрация двух установок, не карта освещённости](mounting-study.png)']
(OUT/'README.md').write_text('\n'.join(lines)+'\n')

# Append material sensitivity when the separately computed audit is available.
from pathlib import Path
import json
study_root=Path(__file__).resolve().parents[1]/'design/pod1000'
if (study_root/'reflectance-sensitivity.json').exists():
 data=json.loads((study_root/'reflectance-sensitivity.json').read_text())
 rows=['','## Чувствительность к отражению чёрного покрытия','',
 'Дополнительная трассировка: 65536 лучей, все непрозрачные детали рассеивают по Ламберту 3% или 8% попавшего потока. Это сценарии, не паспорт конкретной краски. Полностью чёрный режим в примерочной остаётся отдельной идеализацией.','',
 '| Отражение | Режим | За пределами 50°, % исходного потока LED | За пределами 50°, % вышедшего потока |','|---|---|---:|---:|']
 for r in data['results']:
  rows.append(f"| {r['reflectance']*100:.0f}% | {r['podOptic']} | {r['outside50_fraction_of_LED']*100:.3f}% | {r['outside50_fraction_of_escape']*100:.3f}% |")
 rows+=['','[Сырые данные проверки покрытия](reflectance-sensitivity.json). Ненулевая отражательная способность нарушает буквальное отсутствие света за границей 50°. Для изготовленного светильника нужно определить допустимый уровень боковой засветки, выбрать реальное покрытие/линзу и измерить диаграмму. Эта публикация завершает расчётную итерацию, а не разработку готовой оптики.']
 p=study_root/'README.md';p.write_text(p.read_text()+'\n'.join(rows)+'\n')

# Preserve the previous 30-degree iteration for an equal-LED comparison.
old_path=OUT/'previous-30deg-summary.json'
if old_path.exists():
 old=json.loads(old_path.read_text())
 comparison=['','## Что изменилось относительно 30°','',
 'Одинаковые 144 LED, рабочая точка и исходный PPF. Менялись обе геометрические апертуры: щель корпуса 24 → 42 мм и проход кассеты 4 → 10,4 мм; глубина кассеты 14,5 мм сохранена.','',
 '| Режим | Потери при 30° | Потери при 50° | Изменение, процентных пунктов |','|---|---:|---:|---:|']
 for r in [x for x in d['results'] if x['model']=='podFloor' and x['rays']==262144]:
  prior=next(x for x in old['results'] if x['model']=='podFloor' and x['podOptic']==r['podOptic'])
  a=100*prior['budget']['absorption'];b=100*r['budget']['absorption']
  comparison.append(f"| {r['podOptic']} | {a:.1f}% | {b:.1f}% | {b-a:+.1f} |")
 comparison+=['','[Предыдущая итерация 30° — исходные числа](previous-30deg-summary.json). STEP v03 сохранены в папке, текущая примерочная использует v04.']
 p=OUT/'README.md';p.write_text(p.read_text()+'\n'.join(comparison)+'\n')
