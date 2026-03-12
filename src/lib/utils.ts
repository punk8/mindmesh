import type { KnowledgeNode, KnowledgeEdge, GraphData, SearchResult } from '@/types';

/**
 * 生成唯一 ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * 格式化日期
 */
export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * 格式化相对时间
 */
export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const d = new Date(date);
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  if (diffHours < 24) return `${diffHours}小时前`;
  if (diffDays < 7) return `${diffDays}天前`;
  return formatDate(date);
}

/**
 * 截断文本
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * 从内容中提取摘要
 */
export function extractSummary(content: string, maxLength: number = 150): string {
  // 移除 markdown 标记
  const plainText = content
    .replace(/#{1,6}\s/g, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`(.*?)`/g, '$1')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/\n+/g, ' ')
    .trim();
  
  return truncateText(plainText, maxLength);
}

/**
 * 计算节点重要性颜色
 */
export function getImportanceColor(importance: number): string {
  if (importance >= 0.8) return '#f87171';
  if (importance >= 0.6) return '#fbbf24';
  if (importance >= 0.4) return '#34d399';
  return '#94a3b8';
}

/**
 * 模拟 AI 实体提取
 */
export async function extractEntities(content: string): Promise<Partial<KnowledgeNode>[]> {
  // 模拟 API 调用延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // 简单的关键词提取作为 Mock
  const keywords = content.split(/[,，.\n\s]+/).filter(w => w.length > 2);
  const entities: Partial<KnowledgeNode>[] = [];
  
  // 提取前 5 个关键词作为实体
  keywords.slice(0, 5).forEach((keyword, index) => {
    const types = ['concept', 'person', 'organization', 'event', 'product'] as const;
    entities.push({
      id: generateId(),
      label: keyword,
      type: types[index % types.length],
      description: `从文档中提取的概念: ${keyword}`,
      importance: Math.random() * 0.5 + 0.5,
    });
  });
  
  return entities;
}

/**
 * 模拟 AI 关系抽取
 */
export async function extractRelations(
  nodes: Partial<KnowledgeNode>[]
): Promise<Partial<KnowledgeEdge>[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const relations: Partial<KnowledgeEdge>[] = [];
  const relationTypes = ['related_to', 'similar_to', 'is_a', 'part_of', 'causes'] as const;
  
  // 为相邻节点创建关系
  for (let i = 0; i < nodes.length - 1; i++) {
    relations.push({
      id: generateId(),
      sourceId: nodes[i].id!,
      targetId: nodes[i + 1].id!,
      relationType: relationTypes[i % relationTypes.length],
      weight: Math.random() * 0.5 + 0.5,
      confidence: Math.random() * 0.3 + 0.7,
    });
  }
  
  return relations;
}

/**
 * 模拟语义搜索
 */
export async function semanticSearch(
  query: string,
  _nodes: KnowledgeNode[],
  documents: { id: string; title: string; content: string }[]
): Promise<SearchResult[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  // 简单的关键词匹配
  const queryWords = query.toLowerCase().split(/\s+/);
  
  return documents
    .map(doc => {
      const contentLower = doc.content.toLowerCase();
      let relevance = 0;
      
      queryWords.forEach(word => {
        if (doc.title.toLowerCase().includes(word)) {
          relevance += 0.5;
        }
        if (contentLower.includes(word)) {
          relevance += 0.3;
        }
      });
      
      return {
        id: doc.id,
        title: doc.title,
        excerpt: extractSummary(doc.content, 100),
        relevance,
        type: 'document' as const,
      };
    })
    .filter(r => r.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 10);
}

/**
 * 模拟 AI 摘要生成
 */
export async function generateSummary(content: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  const sentences = content.split(/[.。!！?？]+/).filter(s => s.trim().length > 0);
  if (sentences.length <= 2) {
    return content;
  }
  
  // 返回前两句作为摘要
  return sentences.slice(0, 2).join('. ') + '.';
}

/**
 * 模拟 AI 关联发现
 */
export async function findRelatedNodes(
  nodeId: string,
  nodes: KnowledgeNode[],
  edges: KnowledgeEdge[]
): Promise<KnowledgeNode[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // 找到直接关联的节点
  const relatedIds = new Set<string>();
  
  edges.forEach(edge => {
    if (edge.sourceId === nodeId) {
      relatedIds.add(edge.targetId);
    }
    if (edge.targetId === nodeId) {
      relatedIds.add(edge.sourceId);
    }
  });
  
  return nodes.filter(n => relatedIds.has(n.id));
}

/**
 * 随机生成图谱数据（用于演示）
 */
export function generateMockGraphData(): GraphData {
  const nodeCount = 30;
  const nodes: GraphData['nodes'] = [];
  const edges: GraphData['edges'] = [];
  
  const types = ['person', 'organization', 'concept', 'location', 'event', 'product'];
  const labels = [
    '人工智能', '机器学习', '深度学习', '神经网络', 'GPT', 'OpenAI',
    '产品经理', '用户体验', '数据分析', '商业模式', '创业', '融资',
    'Google', 'Microsoft', 'Apple', 'Meta', 'Amazon', 'Tesla',
    '区块链', '比特币', '以太坊', 'Web3', 'NFT', '元宇宙',
    'Python', 'JavaScript', 'React', 'Next.js', 'TypeScript', 'Node.js'
  ];
  
  // 创建节点
  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      id: `node-${i}`,
      label: labels[i % labels.length],
      type: types[i % types.length],
      val: Math.random() * 10 + 5,
    });
  }
  
  // 创建边
  for (let i = 0; i < nodeCount * 1.5; i++) {
    const sourceIdx = Math.floor(Math.random() * nodeCount);
    let targetIdx = Math.floor(Math.random() * nodeCount);
    while (targetIdx === sourceIdx) {
      targetIdx = Math.floor(Math.random() * nodeCount);
    }
    
    edges.push({
      source: `node-${sourceIdx}`,
      target: `node-${targetIdx}`,
      relationType: 'related_to',
      weight: Math.random() * 0.5 + 0.5,
    });
  }
  
  return { nodes, edges };
}
