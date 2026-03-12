import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, AuthState, Document, KnowledgeNode, KnowledgeEdge, GraphData, DataSource } from '@/types';

// 认证 Store
interface AuthStore extends AuthState {
  login: (user: User, token: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
  hydrated: boolean;
  setHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      hydrated: false,
      setHydrated: (hydrated) => set({ hydrated }),
      login: (user, token) => 
        set({ user, token, isAuthenticated: true, isLoading: false }),
      logout: () => 
        set({ user: null, token: null, isAuthenticated: false, isLoading: false }),
      setUser: (user) => set({ user }),
    }),
    {
      name: 'mindmesh-auth',
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);

// 图谱 Store
interface GraphStore {
  nodes: KnowledgeNode[];
  edges: KnowledgeEdge[];
  selectedNode: KnowledgeNode | null;
  isLoading: boolean;
  setGraphData: (nodes: KnowledgeNode[], edges: KnowledgeEdge[]) => void;
  setSelectedNode: (node: KnowledgeNode | null) => void;
  setLoading: (loading: boolean) => void;
  getGraphData: () => GraphData;
}

export const useGraphStore = create<GraphStore>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  isLoading: false,
  setGraphData: (nodes, edges) => set({ nodes, edges }),
  setSelectedNode: (node) => set({ selectedNode: node }),
  setLoading: (loading) => set({ isLoading: loading }),
  getGraphData: () => {
    const { nodes, edges } = get();
    return {
      nodes: nodes.map(n => ({
        id: n.id,
        label: n.label,
        type: n.type,
        val: n.importance * 10 + 5,
        color: getNodeColor(n.type),
      })),
      edges: edges.map(e => ({
        source: e.sourceId,
        target: e.targetId,
        relationType: e.relationType,
        weight: e.weight,
      })),
    };
  },
}));

function getNodeColor(type: string): string {
  const colors: Record<string, string> = {
    person: '#f87171',
    organization: '#60a5fa',
    concept: '#a78bfa',
    location: '#34d399',
    event: '#fbbf24',
    product: '#f472b6',
  };
  return colors[type] || '#94a3b8';
}

// 文档 Store
interface DocumentStore {
  documents: Document[];
  currentDocument: Document | null;
  isLoading: boolean;
  setDocuments: (documents: Document[]) => void;
  setCurrentDocument: (doc: Document | null) => void;
  setLoading: (loading: boolean) => void;
  addDocument: (doc: Document) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
}

export const useDocumentStore = create<DocumentStore>((set) => ({
  documents: [],
  currentDocument: null,
  isLoading: false,
  setDocuments: (documents) => set({ documents }),
  setCurrentDocument: (doc) => set({ currentDocument: doc }),
  setLoading: (loading) => set({ isLoading: loading }),
  addDocument: (doc) => set((state) => ({ 
    documents: [doc, ...state.documents] 
  })),
  updateDocument: (id, updates) => set((state) => ({
    documents: state.documents.map(d => 
      d.id === id ? { ...d, ...updates } : d
    ),
  })),
  deleteDocument: (id) => set((state) => ({
    documents: state.documents.filter(d => d.id !== id),
  })),
}));

// 数据源 Store
interface DataSourceStore {
  dataSources: DataSource[];
  setDataSources: (sources: DataSource[]) => void;
  addDataSource: (source: DataSource) => void;
  removeDataSource: (id: string) => void;
}

export const useDataSourceStore = create<DataSourceStore>((set) => ({
  dataSources: [],
  setDataSources: (sources) => set({ dataSources: sources }),
  addDataSource: (source) => set((state) => ({
    dataSources: [...state.dataSources, source],
  })),
  removeDataSource: (id) => set((state) => ({
    dataSources: state.dataSources.filter(s => s.id !== id),
  })),
}));

// UI Store
interface UIStore {
  sidebarOpen: boolean;
  searchOpen: boolean;
  currentView: 'graph' | 'documents' | 'insights';
  toggleSidebar: () => void;
  setSearchOpen: (open: boolean) => void;
  setCurrentView: (view: 'graph' | 'documents' | 'insights') => void;
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  searchOpen: false,
  currentView: 'graph',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setCurrentView: (view) => set({ currentView: view }),
}));
