// ============================================================
// Dexie.js — IndexedDB Database Schema
// ============================================================

import Dexie, { type Table } from 'dexie';
import type {
  Project,
  Page,
  PageLayout,
  EntryItem,
  Category,
  DictionaryEntry,
  MediaItem,
} from '@/types';

export class CmsDatabase extends Dexie {
  projects!: Table<Project, string>;
  pages!: Table<Page, string>;
  pageLayouts!: Table<PageLayout, string>;
  entries!: Table<EntryItem, string>;
  categories!: Table<Category, string>;
  dictionary!: Table<DictionaryEntry, string>;
  media!: Table<MediaItem, string>;

  constructor() {
    super('StaticCmsDB');

    this.version(1).stores({
      projects: 'id',
      pages: 'id, slug, isHomePage',
      pageLayouts: 'pageId',
      entries: 'id, type, slug, status, *categoryIds, createdAt',
      categories: 'id, type, slug, parentId',
      dictionary: 'id, key',
      media: 'id, filename, mimeType, createdAt',
    });
  }
}

export const db = new CmsDatabase();
