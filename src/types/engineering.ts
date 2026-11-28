// TypeScript definitions for ConstructEng Platform

export type SoilType = 'clay' | 'loam' | 'sand' | 'rock';
export type FoundationType = 'slab' | 'strip' | 'piles_grillage' | 'usphp';
export type WallMaterial = 'aerated_concrete' | 'brick' | 'ceramic_block' | 'timber_frame';
export type SlabType = 'monolithic_concrete' | 'precast_slabs' | 'timber_beams';
export type RoofType = 'gable' | 'hip' | 'flat' | 'mansard';
export type SnowRegion = 1 | 2 | 3 | 4 | 5;

export interface BuildingDimensions {
  lengthM: number;
  widthM: number;
  floorsCount: number;
  floorHeightM: number;
  roofType: RoofType;
  snowRegion: SnowRegion;
}

export interface FoundationParams {
  type: FoundationType;
  thicknessMm: number;
  concreteGrade: 'B20' | 'B25' | 'B30';
  soilType: SoilType;
  waterTableM: number;
  insulationBase: boolean;
}

export interface WallsParams {
  material: WallMaterial;
  density: string;
  wallThicknessMm: number;
  insulationType: 'mineral_wool' | 'eps' | 'pir' | 'none';
  insulationThicknessMm: number;
}

export interface SlabsParams {
  type: SlabType;
  thicknessMm: number;
}

export interface HouseBuildingParams {
  dimensions: BuildingDimensions;
  foundation: FoundationParams;
  walls: WallsParams;
  slabs: SlabsParams;
}

export interface CostBreakdown {
  foundation: number;
  wallsAndSlabs: number;
  roof: number;
  engineeringBasics: number;
  total: number;
}

export interface CalculationResults {
  totalAreaSqm: number;
  buildingVolumeCubM: number;
  deadLoadTonnes: number;
  liveLoadTonnes: number;
  snowWindLoadTonnes: number;
  totalLoadOnFoundationKn: number;
  groundPressureKpa: number;
  groundResistanceKpa: number;
  safetyFactor: number;
  estimatedCostRub: CostBreakdown;
  warnings: string[];
}

export type ProjectStatus = 'draft' | 'under_review' | 'calculation_ready' | 'working_drawings' | 'approved';

export interface DocumentItem {
  id: string;
  title: string;
  type: 'pdf' | 'dwg' | 'xlsx';
  size: string;
  date: string;
  downloadUrl: string;
}

export interface TimelineStep {
  step: string;
  date: string;
  completed: boolean;
  current: boolean;
}

export interface ClientProject {
  id: string;
  name: string;
  address: string;
  createdAt: string;
  status: ProjectStatus;
  buildingParams: HouseBuildingParams;
  results: CalculationResults;
  totalCost: number;
  progressPercent: number;
  documents: DocumentItem[];
  timeline: TimelineStep[];
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface NormStandard {
  code: string;
  title: string;
  category: 'Нагрузки' | 'Основания' | 'Конструкции' | 'Теплотехника';
  keyRules: string[];
  link: string;
}
