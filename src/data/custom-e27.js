// Concept lamps, not measured products. Cree CLJ-DS71 rev1B, 4000 K / CRI 90:
// reference PPF 0.42 µmol/s per LED at 55 mA, 2.67 V and 25 °C.
export const customE27 = Object.fromEntries([
  ["customE27_8", 48, 65, "8 Вт · теневыносливые"],
  ["customE27_16", 96, 80, "16 Вт · средняя потребность"],
  ["customE27_24", 144, 100, "24 Вт · светолюбивые"],
].map(([id, count, diameter, label]) => [id, {
  name: `Кастомная E27 · ${label} · проект`,
  type: "bulb",
  technology: "custom-e27",
  mounts: ["bellE27"],
  size: [diameter, diameter, 144],
  emitterDiameter: diameter - 10,
  ledCount: count,
  watts: count * 2.67 * 0.055 / 0.90,
  ppfLevels: [0.85, 0.90, 0.95].map(k => count * 0.42 * k * k),
  angle: 60,
  dimmable: false,
  prototype: true,
  url: "./design/bellflower/custom-e27.md",
  evidence: `${count} LED · 4000 K · CRI ≥90. Корпус Ø${diameter} × 144 мм; светящееся окно Ø${diameter - 10} мм. PPF — расчёт по справочным данным Cree с допущениями на нагрев и окно лампы, не измерение. База: 90% × 90%; диапазон: 85% × 85% — 95% × 95%. Проектная оптика лампы: пучок 60° по половине максимума, не измерение. Если у плафона есть прозрачная чаша, её потери и преломление пока не учтены; зеркальные стенки трассируются отдельно. Драйвер и охлаждение требуют разработки.`,
} ]));
