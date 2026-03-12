// 用户相关类型
export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  subscriptionTier: 'free' | 'pro' | 'team';
  createdAt: string;
  updatedAt: string;
}

// 文档相关类型
export interface Document {
  id: string;
  userId: string;
  sourceType: 'notion' | 'local' | 'dropbox' | 'gdocs';
  sourceId?: string;
  title: string;
  content: string;
  metadata?: Record<string, unknown>;
  isIndexed: boolean;
  createdAt: string;
  updatedAt: string;
}

// 知识图谱节点
export interface KnowledgeNode {
  id: string;
  userId: string;
  label: string;
  type: 'person' | 'organization' | 'concept' | 'location' | 'event' | 'product';
  description?: string;
  sourceDocId?: string;
  importance: number;
  createdAt: string;
  updatedAt: string;
}

// 知识图谱边
export interface KnowledgeEdge {
  id: string;
  sourceId: string;
  targetId: string;
  relationType: 'related_to' | 'similar_to' | 'opposite_of' | 'is_a' | 'part_of' | 'causes' | 'depends_on' | 'links_to';
  weight: number;
  confidence: number;
  source?: string;
  createdAt: string;
}

// 图谱数据（前端用）
export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface GraphNode {
  id: string;
  label: string;
  type: string;
  val?: number; // 用于可视化大小
  color?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  relationType: string;
  weight: number;
}

// 搜索结果
export interface SearchResult {
  id: string;
  title: string;
  excerpt: string;
  relevance: number;
  type: 'document' | 'node';
}

// AI 洞察卡片
export interface InsightCard {
  id: string;
  userId: string;
  title: string;
  content: string;
  sourceNodeIds: string[];
  insightType: 'connection' | 'summary' | 'suggestion' | 'question';
  isRead: boolean;
  createdAt: string;
}

// API 响应类型
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown[];
  };
  meta?: {
    timestamp: string;
    requestId?: string;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

// 认证相关
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// 数据源
export interface DataSource {
  id: string;
  userId: string;
  provider: 'notion' | 'dropbox' | 'gdocs' | 'gmail' | 'local';
  status: 'active' | 'inactive' | 'error';
  lastSyncAt?: string;
  createdAt: string;
}
