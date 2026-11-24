// ============================================================
// Core Data Types — WordPress-like Architecture for Static CMS
// ============================================================

export type Locale = 'ru' | 'uz';

export interface LocalizedString {
  ru: string;
  uz: string;
}

export const emptyLocalized = (): LocalizedString => ({ ru: '', uz: '' });

// ─── Site Design Tokens ─────────────────────────────────────
export interface SiteDesignTokens {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    textPrimary: string;
    textMuted: string;
    border: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    baseSizePx: number;
    scaleRatio: number;
  };
  layout: {
    containerMaxWidth: number;
    borderRadiusSm: number;
    borderRadiusMd: number;
    borderRadiusLg: number;
  };
}

export const defaultDesignTokens: SiteDesignTokens = {
  colors: {
    primary: '#1D4ED8',
    secondary: '#9333EA',
    background: '#FFFFFF',
    surface: '#F8FAFC',
    textPrimary: '#0F172A',
    textMuted: '#64748B',
    border: '#E2E8F0',
  },
  typography: {
    headingFont: 'Inter',
    bodyFont: 'Inter',
    baseSizePx: 16,
    scaleRatio: 1.25,
  },
  layout: {
    containerMaxWidth: 1200,
    borderRadiusSm: 4,
    borderRadiusMd: 8,
    borderRadiusLg: 16,
  },
};

// ─── Category ───────────────────────────────────────────────
export interface Category {
  id: string;
  type: 'post' | 'product';
  slug: string;
  parentId: string | null;
  name: LocalizedString;
  description: LocalizedString;
  createdAt: string;
}

// ─── Entry Item (Post / Product — Custom Post Types) ────────
export interface ProductMeta {
  sku: string;
  price: number;
  oldPrice?: number;
  currency: 'UZS' | 'USD';
  inStock: boolean;
  attributes: Array<{ key: LocalizedString; value: LocalizedString }>;
}

export type EntryStatus = 'published' | 'draft';

export interface EntryItem {
  id: string;
  type: 'post' | 'product';
  slug: string;
  categoryIds: string[];
  status: EntryStatus;
  createdAt: string;
  updatedAt: string;
  featuredImage: string;
  gallery: string[];
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString;
  seo?: {
    title: LocalizedString;
    description: LocalizedString;
    ogImage?: string;
  };
  productMeta?: ProductMeta;
}

// ─── Page ───────────────────────────────────────────────────
export interface Page {
  id: string;
  slug: string;
  title: LocalizedString;
  seo: {
    title: LocalizedString;
    description: LocalizedString;
    ogImage?: string;
  };
  isHomePage: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Static Strings Dictionary ──────────────────────────────
export interface DictionaryEntry {
  id: string;
  key: string;
  value: LocalizedString;
}

// ─── Media Library ──────────────────────────────────────────
export interface MediaItem {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  url: string;         // Object URL or base64 data URI
  blobData?: Blob;     // Raw blob for IndexedDB storage
  alt: LocalizedString;
  createdAt: string;
}

// ─── Builder Node (AST for Page Builder) ────────────────────
export type BuilderNodeType =
  | 'section'
  | 'container'
  | 'grid'
  | 'heading'
  | 'text'
  | 'image'
  | 'button'
  | 'divider'
  | 'smart-feed'
  | 'header'
  | 'footer'
  | 'lang-switcher'
  | 'breadcrumbs';

export type AnimationType = 'none' | 'fade-up' | 'fade-in' | 'scale-in';

export type CardPreset = 'minimal' | 'bordered' | 'overlay' | 'horizontal';

export interface WidgetConfig {
  sourceType: 'post' | 'product';
  categoryId: string | 'all';
  cardPreset: CardPreset;
  limit: number;
  columns: number;
}

export interface BuilderNodeStyles {
  desktop: Record<string, string>;
  tablet?: Record<string, string>;
  mobile?: Record<string, string>;
  hover?: Record<string, string>;
  animation?: {
    type: AnimationType;
    durationMs: number;
    delayMs: number;
  };
}

export interface BuilderNode {
  id: string;
  type: BuilderNodeType;
  label?: string;
  props: {
    text?: LocalizedString;
    src?: string;
    href?: LocalizedString;
    dictionaryKey?: string;
    level?: 1 | 2 | 3 | 4 | 5 | 6;       // for headings
    columns?: number;                       // for grid
    widgetConfig?: WidgetConfig;
  };
  styles: BuilderNodeStyles;
  children: BuilderNode[];
  hidden?: boolean;
}

// ─── Page Layout (connects Page to its BuilderNode tree) ────
export interface PageLayout {
  pageId: string;
  tree: BuilderNode[];
}

// ─── Project (top-level container) ──────────────────────────
export interface Project {
  id: string;
  name: string;
  designTokens: SiteDesignTokens;
  createdAt: string;
  updatedAt: string;
}
