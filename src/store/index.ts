// ============================================================
// Zustand Store — Global App State
// ============================================================

import { create } from 'zustand';
import { temporal } from 'zundo';
import type { Locale, SiteDesignTokens, BuilderNode } from '@/types';
import { defaultDesignTokens } from '@/types';

// ─── UI Store (global UI state) ─────────────────────────────
interface UIState {
  activeLocale: Locale;
  setActiveLocale: (locale: Locale) => void;
  sidebarTab: 'elements' | 'layers';
  setSidebarTab: (tab: 'elements' | 'layers') => void;
  inspectorTab: 'content' | 'style';
  setInspectorTab: (tab: 'content' | 'style') => void;
  breakpoint: 'desktop' | 'laptop' | 'tablet' | 'mobile';
  setBreakpoint: (bp: 'desktop' | 'laptop' | 'tablet' | 'mobile') => void;
  isPreviewMode: boolean;
  setPreviewMode: (v: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeLocale: 'ru',
  setActiveLocale: (locale) => set({ activeLocale: locale }),
  sidebarTab: 'elements',
  setSidebarTab: (tab) => set({ sidebarTab: tab }),
  inspectorTab: 'content',
  setInspectorTab: (tab) => set({ inspectorTab: tab }),
  breakpoint: 'desktop',
  setBreakpoint: (bp) => set({ breakpoint: bp }),
  isPreviewMode: false,
  setPreviewMode: (v) => set({ isPreviewMode: v }),
}));

// ─── Builder Store (page tree with undo/redo) ───────────────
interface BuilderState {
  pageId: string | null;
  tree: BuilderNode[];
  selectedNodeId: string | null;
  hoveredNodeId: string | null;

  setPageId: (id: string | null) => void;
  setTree: (tree: BuilderNode[]) => void;
  setSelectedNodeId: (id: string | null) => void;
  setHoveredNodeId: (id: string | null) => void;
  updateNode: (nodeId: string, updater: (node: BuilderNode) => BuilderNode) => void;
  insertNode: (parentId: string | null, index: number, node: BuilderNode) => void;
  removeNode: (nodeId: string) => void;
  moveNode: (nodeId: string, newParentId: string | null, newIndex: number) => void;
}

function mapTree(nodes: BuilderNode[], fn: (n: BuilderNode) => BuilderNode): BuilderNode[] {
  return nodes.map((n) => {
    const updated = fn(n);
    return { ...updated, children: mapTree(updated.children, fn) };
  });
}

function findAndRemove(nodes: BuilderNode[], nodeId: string): { nodes: BuilderNode[]; removed: BuilderNode | null } {
  let removed: BuilderNode | null = null;
  const filtered = nodes.filter((n) => {
    if (n.id === nodeId) { removed = n; return false; }
    return true;
  });
  if (removed) return { nodes: filtered, removed };
  return {
    nodes: filtered.map((n) => {
      const result = findAndRemove(n.children, nodeId);
      if (result.removed) removed = result.removed;
      return { ...n, children: result.nodes };
    }),
    removed,
  };
}

function insertAtIndex(nodes: BuilderNode[], parentId: string | null, index: number, node: BuilderNode): BuilderNode[] {
  if (parentId === null) {
    const copy = [...nodes];
    copy.splice(index, 0, node);
    return copy;
  }
  return nodes.map((n) => {
    if (n.id === parentId) {
      const children = [...n.children];
      children.splice(index, 0, node);
      return { ...n, children };
    }
    return { ...n, children: insertAtIndex(n.children, parentId, index, node) };
  });
}

export const useBuilderStore = create<BuilderState>()(
  temporal(
    (set) => ({
      pageId: null,
      tree: [],
      selectedNodeId: null,
      hoveredNodeId: null,

      setPageId: (id) => set({ pageId: id }),
      setTree: (tree) => set({ tree }),
      setSelectedNodeId: (id) => set({ selectedNodeId: id }),
      setHoveredNodeId: (id) => set({ hoveredNodeId: id }),

      updateNode: (nodeId, updater) =>
        set((state) => ({
          tree: mapTree(state.tree, (n) => (n.id === nodeId ? updater(n) : n)),
        })),

      insertNode: (parentId, index, node) =>
        set((state) => ({
          tree: insertAtIndex(state.tree, parentId, index, node),
        })),

      removeNode: (nodeId) =>
        set((state) => ({
          tree: findAndRemove(state.tree, nodeId).nodes,
          selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
        })),

      moveNode: (nodeId, newParentId, newIndex) =>
        set((state) => {
          const { nodes, removed } = findAndRemove(state.tree, nodeId);
          if (!removed) return state;
          return { tree: insertAtIndex(nodes, newParentId, newIndex, removed) };
        }),
    }),
    {
      limit: 50,
      equality: (a, b) => a.tree === b.tree,
    }
  )
);

// ─── Design Tokens Store ────────────────────────────────────
interface DesignTokensState {
  tokens: SiteDesignTokens;
  setTokens: (tokens: SiteDesignTokens) => void;
  updateColors: (colors: Partial<SiteDesignTokens['colors']>) => void;
  updateTypography: (typo: Partial<SiteDesignTokens['typography']>) => void;
  updateLayout: (layout: Partial<SiteDesignTokens['layout']>) => void;
}

export const useDesignTokensStore = create<DesignTokensState>((set) => ({
  tokens: defaultDesignTokens,
  setTokens: (tokens) => set({ tokens }),
  updateColors: (colors) =>
    set((state) => ({ tokens: { ...state.tokens, colors: { ...state.tokens.colors, ...colors } } })),
  updateTypography: (typo) =>
    set((state) => ({ tokens: { ...state.tokens, typography: { ...state.tokens.typography, ...typo } } })),
  updateLayout: (layout) =>
    set((state) => ({ tokens: { ...state.tokens, layout: { ...state.tokens.layout, ...layout } } })),
}));
