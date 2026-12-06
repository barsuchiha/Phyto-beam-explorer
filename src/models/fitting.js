import { luminaires, mounts, fittingSources } from "../data/luminaires.js";
import { plantShapes } from "../data/plant-shapes.js";
import { modules } from "../data/hardware.js";
import { coolingScenarios } from "../data/source-specs.js";

export function sourceFit(mountId, sourceId) {
  const mount = mounts[mountId],
    source = fittingSources[sourceId];
  if (source?.type === "fixture")
    return { ok: false, reason: "Нужно отдельное крепление для линейного светильника" };
  if (!mount || !source || mount.type !== source.type)
    return { ok: false, reason: "Другой тип крепления" };
  if (source.mounts && !source.mounts.includes(mountId))
    return { ok: false, reason: source.technology?.startsWith("pod-") ? "Эта плата рассчитана на другой вариант стручка" : "Кастомная E27 рассчитана для колокольчиков с посадкой E27" };
  if (mount.sources && !mount.sources.includes(sourceId))
    return {
      ok: false,
      reason: mountId === "bellE27" ? "Для этой сборки предусмотрены три кастомные E27" : ["podRail", "podLinneaRail"].includes(mountId) ? "Для стручка предусмотрены три кастомные LED-линейки" : "Для этой кассеты предусмотрены две узкие COMPACT 21",
    };
  if (mount.type === "bulb")
    return {
      ok: source.size[0] <= mount.maxDiameter,
      reason:
        source.size[0] <= mount.maxDiameter
          ? mountId === "bellE27" ? "Габаритный макет E27; охлаждение и патрон требуют проверки" : "Открытый подвес E27; высота и масса проверяются отдельно"
          : `Диаметр ${source.size[0]} мм превышает габарит примерки ${mount.maxDiameter} мм`,
      rotated: false,
    };
  const [w, d] = source.size,
    [a, b] = mount.opening.map((x) => x - 2 * mount.margin);
  const straight = w <= a && d <= b,
    rotated = d <= a && w <= b;
  return {
    ok: straight || rotated,
    rotated: !straight && rotated,
    reason:
      straight || rotated
        ? "Входит в окно с заданным зазором"
        : `Не входит в окно ${mount.opening.join(" × ")} мм с зазором ${mount.margin} мм`,
  };
}
export const compatibleSources = (mount) =>
  Object.keys(fittingSources).filter((id) => sourceFit(mount, id).ok);
export const modelDefaults = {
  model: "B3flex",
  pose: 0,
  mount: "original",
  source: "square50",
  plant: "monstera",
  plantSize: 100,
  leafTilt: 0,
  plantTurn: 0,
  install: 150,
  plantOffset: 0,
  chairOffset: 0,
  lampDistance: null,
  dim: 70,
  enabled: true,
  sourceCurrent: 350,
  beamAngle: 60,
  podOptic: "cutoff",
  podBeam: 30,
  tariff: 8.9,
  driverEfficiency: 90,
  cooling: "shared-05",
  ambient: 25,
  hours: 12,
  windowWeather: "off",
  windowDistance: null,
  windowWallY: null,
  windowLevel: 100,
  daylightHours: 10,
  sunHours: 3,
  receiver: "leaves",
  colorMetric: "ppfd",
  canopy: 105,
  flap: 45,
  screen: false,
  screenLength: 6,
  screenGap: 1,
  opening: 60,
  sector: 180,
  material: "mirror",
  reflectance: 90,
  towerTurn: 0,
  jointMiddle: 45,
  jointTop: 45,
  clearTransmission: 92,
  slotTransmission: 75,
};
const clamp = (v, lo, hi, fallback) =>
  Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : fallback;
export function normalizeFitting(input = {}) {
  const s = { ...modelDefaults, ...input };
  if (!Object.hasOwn(luminaires, s.model)) s.model = modelDefaults.model;
  const m = luminaires[s.model];
  if (!m.mounts.includes(s.mount)) s.mount = m.mounts[0];
  const allowed = compatibleSources(s.mount);
  if (!allowed.includes(s.source)) s.source = allowed[0];
  if (!Object.hasOwn(plantShapes, s.plant)) s.plant = "monstera";
  const p = plantShapes[s.plant];
  s.plantSize = clamp(s.plantSize, p.min, p.max, p.initial);
  // Retired manual tilt: old saves use the species' natural posture again.
  // This keeps the height control equal to the actual height above the soil.
  s.leafTilt = 0;
  s.plantTurn = clamp(s.plantTurn, 0, 360, 0);
  s.pose = Math.round(
    clamp(
      s.pose,
      0,
      m.poseCount ? m.poseCount - 1 : ["B2", "B3", "G2", "pinocchio"].includes(s.model)
        ? 2
        : ["luna", "archetto", "B3flex", "olive"].includes(s.model)
          ? 0
          : 1,
      0,
    ),
  );
  s.install = clamp(s.install, 50, m.installMax ?? 250, m.install ?? 130);
  s.plantOffset = clamp(s.plantOffset, -60, 60, 0);
  s.chairOffset = clamp(s.chairOffset, -60, 80, 0);
  // Wall mounts also discard free placement from old saves / model switches.
  s.lampDistance =
    m.wallMountMeshes || s.lampDistance == null
      ? null
      : clamp(s.lampDistance, 0, 500, 100);
  s.dim = fittingSources[s.source].dimmable ? clamp(s.dim, 0, 100, 70) : 100;
  s.enabled = s.enabled !== false;
  const currents = modules[s.source]?.rows.map((row) => row[0]);
  s.sourceCurrent = currents?.includes(Number(s.sourceCurrent))
    ? Number(s.sourceCurrent) : 350;
  s.beamAngle = m.customE27Controls && [30, 40, 60].includes(Number(s.beamAngle))
    ? Number(s.beamAngle) : 60;
  s.podBeam = m.linnea ? 30 : [30,50].includes(Number(s.podBeam)) ? Number(s.podBeam) : 30;
  s.podOptic = m.linnea ? (s.podOptic === "linnea" ? "linnea" : "linneaCutoff") : ["original", "lens"].includes(s.podOptic) ? s.podOptic : "cutoff";
  s.tariff = clamp(s.tariff, 0, 100, 8.9);
  s.driverEfficiency = clamp(s.driverEfficiency, 50, 100, 90);
  s.ambient = clamp(s.ambient, 18, 35, 25);
  s.cooling = Object.hasOwn(coolingScenarios, s.cooling) ? s.cooling : "shared-05";
  s.hours = clamp(s.hours, 6, 16, 12);
  s.windowWeather = ["off", "cloudy", "sunny"].includes(s.windowWeather)
    ? s.windowWeather
    : "off";
  s.windowLevel = clamp(s.windowLevel, 0, 200, 100);
  // null preserves the old wall position until the distance is first changed.
  s.windowDistance =
    s.windowDistance == null ? null : clamp(s.windowDistance, 5, 500, 100);
  s.windowWallY =
    s.windowWallY == null ? null : clamp(s.windowWallY, 0.05, 10, null);
  s.daylightHours = clamp(s.daylightHours, 4, 16, 10);
  s.sunHours = clamp(s.sunHours, 0, Math.min(8, s.daylightHours), 3);
  // Migrate old shell settings: incident light is always calculated on leaves.
  s.receiver = "leaves";
  // Migrate saved DLI maps to the single PPFD map.
  s.colorMetric = "ppfd";
  s.canopy = clamp(s.canopy, 70, 140, 105);
  s.flap = clamp(s.flap, 25, 65, 45);
  s.screen = m.optic === "cone" && s.screen === true;
  s.screenLength = clamp(s.screenLength, 3, 30, 6);
  s.screenGap = clamp(s.screenGap, 0.5, 5, 1);
  s.opening = clamp(s.opening, 0, 120, 60);
  s.sector = [90, 180, 270, 360].includes(Number(s.sector))
    ? Number(s.sector)
    : 180;
  s.material = ["absorb", "mirror", "diffuse"].includes(s.material)
    ? s.material
    : "mirror";
  s.reflectance = clamp(s.reflectance, 0, 100, 90);
  for (const k of ["towerTurn", "jointMiddle", "jointTop"])
    s[k] = clamp(s[k], -180, 180, modelDefaults[k]);
  s.clearTransmission = clamp(s.clearTransmission, 0, 100, 92);
  s.slotTransmission = clamp(s.slotTransmission, 0, 100, 75);
  return s;
}
export function changeFitting(state, key, value) {
  const next = { ...state, [key]: value };
  if (
    [
      "windowDistance",
      "plant",
      "plantSize",
      "plantOffset",
      "leafTilt",
    ].includes(key) ||
    (key === "model" && value !== state.model)
  )
    next.windowWallY = null;
  if (key === "model" && luminaires[value]) {
    next.pose = 0;
    next.install = luminaires[value].install ?? 130;
    next.mount = luminaires[value].mounts[0];
    if (luminaires[state.model]?.pod && luminaires[value].pod) {
      const power = state.source.match(/(12|24|36)$/)?.[1] ?? "24";
      next.source = (luminaires[value].linnea ? "podLinnea" : "podLED") + power;
    }
    if (value === "olive") {
      next.receiver = "leaves";
      next.plantOffset = 0;
    }
  }
  if (key === "plant" && plantShapes[value]) {
    next.plantSize = plantShapes[value].initial;
    next.leafTilt = 0;
  }
  const normalized = normalizeFitting(next);
  if (
    normalized.source.startsWith("mfE27_") &&
    normalized.source !== state.source
  )
    normalized.screen = false;
  return normalized;
}
