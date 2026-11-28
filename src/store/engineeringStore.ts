import { create } from 'zustand';
import type { HouseBuildingParams, CalculationResults } from '../types/engineering';
import { DEFAULT_BUILDING_PARAMS } from '../lib/defaultData';
import { calculateStructuralLoads } from '../lib/calculations';

interface EngineeringState {
  // Параметры дома
  buildingParams: HouseBuildingParams;
  calculationResults: CalculationResults;
  updateDimensions: (dims: Partial<HouseBuildingParams['dimensions']>) => void;
  updateFoundation: (found: Partial<HouseBuildingParams['foundation']>) => void;
  updateWalls: (walls: Partial<HouseBuildingParams['walls']>) => void;
  updateSlabs: (slabs: Partial<HouseBuildingParams['slabs']>) => void;
  resetToDefaults: () => void;

  // Управление AI ассистентом Gemini
  isAiDrawerOpen: boolean;
  isAiFullScreen: boolean;
  openAiDrawer: (initialPrompt?: string) => void;
  closeAiDrawer: () => void;
  toggleAiDrawer: () => void;
  toggleAiFullScreen: () => void;
  aiQuickPrompt: string | null;
  setAiQuickPrompt: (prompt: string | null) => void;

  // Выбранный проект в кабинете
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
}

export const useEngineeringStore = create<EngineeringState>((set) => ({
  buildingParams: DEFAULT_BUILDING_PARAMS,
  calculationResults: calculateStructuralLoads(DEFAULT_BUILDING_PARAMS),

  updateDimensions: (dims) =>
    set((state) => {
      const newParams = {
        ...state.buildingParams,
        dimensions: { ...state.buildingParams.dimensions, ...dims },
      };
      return {
        buildingParams: newParams,
        calculationResults: calculateStructuralLoads(newParams),
      };
    }),

  updateFoundation: (found) =>
    set((state) => {
      const newParams = {
        ...state.buildingParams,
        foundation: { ...state.buildingParams.foundation, ...found },
      };
      return {
        buildingParams: newParams,
        calculationResults: calculateStructuralLoads(newParams),
      };
    }),

  updateWalls: (walls) =>
    set((state) => {
      const newParams = {
        ...state.buildingParams,
        walls: { ...state.buildingParams.walls, ...walls },
      };
      return {
        buildingParams: newParams,
        calculationResults: calculateStructuralLoads(newParams),
      };
    }),

  updateSlabs: (slabs) =>
    set((state) => {
      const newParams = {
        ...state.buildingParams,
        slabs: { ...state.buildingParams.slabs, ...slabs },
      };
      return {
        buildingParams: newParams,
        calculationResults: calculateStructuralLoads(newParams),
      };
    }),

  resetToDefaults: () =>
    set(() => ({
      buildingParams: DEFAULT_BUILDING_PARAMS,
      calculationResults: calculateStructuralLoads(DEFAULT_BUILDING_PARAMS),
    })),

  // AI Drawer
  isAiDrawerOpen: false,
  isAiFullScreen: false,
  openAiDrawer: (initialPrompt?: string) =>
    set({
      isAiDrawerOpen: true,
      aiQuickPrompt: initialPrompt || null,
    }),
  closeAiDrawer: () => set({ isAiDrawerOpen: false, aiQuickPrompt: null }),
  toggleAiDrawer: () => set((state) => ({ isAiDrawerOpen: !state.isAiDrawerOpen })),
  toggleAiFullScreen: () => set((state) => ({ isAiFullScreen: !state.isAiFullScreen })),
  aiQuickPrompt: null,
  setAiQuickPrompt: (prompt) => set({ aiQuickPrompt: prompt }),

  // Кабинет
  activeProjectId: 'proj-001',
  setActiveProjectId: (id) => set({ activeProjectId: id }),
}));
