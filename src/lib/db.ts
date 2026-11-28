import Dexie, { type EntityTable } from 'dexie';
import type { ClientProject, HouseBuildingParams, CalculationResults, AiChatMessage } from '../types/engineering';
import { INITIAL_DEMO_PROJECTS } from './defaultData';

export interface SavedCalculationRecord {
  id?: number;
  title: string;
  createdAt: string;
  params: HouseBuildingParams;
  results: CalculationResults;
}

const db = new Dexie('ConstructEngDatabase') as Dexie & {
  projects: EntityTable<ClientProject, 'id'>;
  savedCalculations: EntityTable<SavedCalculationRecord, 'id'>;
  chatMessages: EntityTable<AiChatMessage, 'id'>;
};

// Schema definition
db.version(1).stores({
  projects: 'id, name, status, createdAt',
  savedCalculations: '++id, title, createdAt',
  chatMessages: 'id, role, timestamp',
});

// Seed demo data if empty
export async function seedDatabaseIfEmpty() {
  const count = await db.projects.count();
  if (count === 0) {
    await db.projects.bulkAdd(INITIAL_DEMO_PROJECTS);
  }
}

export { db };
