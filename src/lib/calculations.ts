import type { HouseBuildingParams, CalculationResults, CostBreakdown } from '../types/engineering';

export const SOIL_RESISTANCE_KPA: Record<string, number> = {
  clay: 200,   // Глина пластичная
  loam: 250,   // Суглинок полутвердый
  sand: 320,   // Песок средней крупности
  rock: 700,   // Скальный / крупнообломочный грунт
};

export const SNOW_LOAD_KPA: Record<number, number> = {
  1: 0.8,
  2: 1.2,
  3: 1.8,
  4: 2.4,
  5: 3.2,
};

export function calculateStructuralLoads(params: HouseBuildingParams): CalculationResults {
  const { dimensions, foundation, walls, slabs } = params;
  const { lengthM, widthM, floorsCount, floorHeightM, roofType, snowRegion } = dimensions;

  // 1. Геометрия
  const footprintAreaSqm = lengthM * widthM;
  const totalAreaSqm = footprintAreaSqm * floorsCount;
  const perimeterM = 2 * (lengthM + widthM);
  const buildingHeightM = floorsCount * floorHeightM + (roofType === 'flat' ? 0.5 : 2.8);
  const buildingVolumeCubM = footprintAreaSqm * buildingHeightM;

  // 2. Вес фундамента
  let foundationAreaM2 = footprintAreaSqm;
  let foundationWeightTonnes = 0;
  const concreteDensity = 2.5; // т/м³

  if (foundation.type === 'slab' || foundation.type === 'usphp') {
    const thicknessM = foundation.thicknessMm / 1000;
    foundationAreaM2 = footprintAreaSqm;
    foundationWeightTonnes = footprintAreaSqm * thicknessM * concreteDensity;
  } else if (foundation.type === 'strip') {
    const stripWidthM = 0.5;
    const stripHeightM = foundation.thicknessMm / 1000;
    // Периметр + 1 центральная несущая стена по длине
    const totalStripLengthM = perimeterM + lengthM;
    foundationAreaM2 = totalStripLengthM * stripWidthM;
    foundationWeightTonnes = totalStripLengthM * stripWidthM * stripHeightM * concreteDensity;
  } else if (foundation.type === 'piles_grillage') {
    // Сваи шагом 1.8м
    const totalWallLength = perimeterM + lengthM;
    const pilesCount = Math.ceil(totalWallLength / 1.8);
    const pileTipArea = Math.PI * Math.pow(0.15, 2); // сваи Ø300мм
    foundationAreaM2 = pilesCount * pileTipArea * 2.5; // С учетом бокового трения эффективная опора
    const grillageWeight = totalWallLength * 0.4 * 0.4 * concreteDensity;
    const pilesWeight = pilesCount * (Math.PI * 0.0225 * 3.0) * concreteDensity;
    foundationWeightTonnes = grillageWeight + pilesWeight;
  }

  // 3. Вес стен
  let wallMaterialDensity = 0.5; // т/м³ (газобетон D400-500)
  if (walls.material === 'brick') wallMaterialDensity = 1.8;
  if (walls.material === 'ceramic_block') wallMaterialDensity = 0.9;
  if (walls.material === 'timber_frame') wallMaterialDensity = 0.25;

  const wallThicknessM = walls.wallThicknessMm / 1000;
  // Наружные стены (минус 20% площади на окна и двери) + внутренние несущие стены (длина дома)
  const totalWallLength = perimeterM + lengthM;
  const totalWallAreaSqm = totalWallLength * (floorsCount * floorHeightM) * 0.82;
  const wallsWeightTonnes = totalWallAreaSqm * wallThicknessM * wallMaterialDensity;

  // 4. Вес перекрытий
  let slabWeightPerSqm = 0.35; // т/м² для ж/б плиты
  if (slabs.type === 'timber_beams') slabWeightPerSqm = 0.08;
  if (slabs.type === 'precast_slabs') slabWeightPerSqm = 0.32;

  // Число перекрытий: между этажами + чердачное
  const slabsCount = floorsCount;
  const slabsWeightTonnes = footprintAreaSqm * slabsCount * slabWeightPerSqm;

  // 5. Вес кровли
  let roofAngleFactor = 1.15;
  if (roofType === 'hip') roofAngleFactor = 1.25;
  if (roofType === 'flat') roofAngleFactor = 1.05;
  const roofAreaSqm = footprintAreaSqm * roofAngleFactor;
  const roofSelfWeightTonnes = (roofAreaSqm * 45) / 1000; // ~45 кг/м² стропилка + покрытие

  // Итого постоянная нагрузка (Dead Load)
  const deadLoadTonnes = Number((foundationWeightTonnes + wallsWeightTonnes + slabsWeightTonnes + roofSelfWeightTonnes).toFixed(1));

  // 6. Полезная временная нагрузка (Live Load по СП 20.13330)
  // 150 кг/м² = 0.15 т/м²
  const liveLoadTonnes = Number((totalAreaSqm * 0.15).toFixed(1));

  // 7. Снеговая и ветровая нагрузка (СП 20.13330)
  const snowKpa = SNOW_LOAD_KPA[snowRegion] || 1.8;
  const snowLoadTonnes = Number(((footprintAreaSqm * snowKpa * 100) / 1000).toFixed(1));
  const windLoadTonnes = Number(((perimeterM * buildingHeightM * 0.35 * 100) / 1000).toFixed(1));
  const snowWindLoadTonnes = Number((snowLoadTonnes + windLoadTonnes).toFixed(1));

  // 8. Суммарная нагрузка на основание (в килоньютонах, 1 т ≈ 9.81 кН)
  const totalMassTonnes = deadLoadTonnes + liveLoadTonnes + snowWindLoadTonnes;
  const totalLoadOnFoundationKn = Math.round(totalMassTonnes * 9.81);

  // 9. Расчетное давление на основание грунта (кПа = кН / м²)
  const groundPressureKpa = Number((totalLoadOnFoundationKn / Math.max(foundationAreaM2, 1)).toFixed(1));
  const groundResistanceKpa = SOIL_RESISTANCE_KPA[foundation.soilType] || 250;
  const safetyFactor = Number((groundResistanceKpa / Math.max(groundPressureKpa, 0.1)).toFixed(2));

  // 10. Оценка стоимости строительства (руб.)
  const costBreakdown: CostBreakdown = {
    foundation: Math.round(footprintAreaSqm * (foundation.type === 'slab' ? 9500 : foundation.type === 'usphp' ? 12500 : 7500)),
    wallsAndSlabs: Math.round(totalAreaSqm * (walls.material === 'brick' ? 18000 : walls.material === 'ceramic_block' ? 15500 : 12000)),
    roof: Math.round(roofAreaSqm * (roofType === 'flat' ? 4500 : 6200)),
    engineeringBasics: Math.round(totalAreaSqm * 5500),
    total: 0,
  };
  costBreakdown.total = costBreakdown.foundation + costBreakdown.wallsAndSlabs + costBreakdown.roof + costBreakdown.engineeringBasics;

  // 11. Формирование предупреждений
  const warnings: string[] = [];
  if (safetyFactor < 1.2) {
    warnings.push(`Внимание: Расчетное давление на основание (${groundPressureKpa} кПа) близко к предельному сопротивлению грунта (${groundResistanceKpa} кПа). Рекомендуется увеличить площадь подошвы фундамента.`);
  }
  if (foundation.waterTableM < 1.2 && foundation.type === 'strip') {
    warnings.push('Высокий уровень грунтовых вод (< 1.2м). Для ленточного фундамента потребуется усиленная дренажная система и гидроизоляция. Рекомендуется монолитная плита.');
  }
  if (walls.material === 'aerated_concrete' && floorsCount >= 3) {
    warnings.push('Для 3-этажного здания из газобетона требуется обязательный монолитный железобетонный каркас или пилоны.');
  }

  return {
    totalAreaSqm,
    buildingVolumeCubM: Math.round(buildingVolumeCubM),
    deadLoadTonnes,
    liveLoadTonnes,
    snowWindLoadTonnes,
    totalLoadOnFoundationKn,
    groundPressureKpa,
    groundResistanceKpa,
    safetyFactor,
    estimatedCostRub: costBreakdown,
    warnings,
  };
}
