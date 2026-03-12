'use client';

import { useState } from 'react';
import { formatRelativeTime, extractSummary } from '@/lib/utils';
import type { Document } from '@/types';
import { 
  FileText, 
  MoreVertical, 
  Search, 
  Plus, 
  Filter,
  Trash2,
  Edit,
  ExternalLink,
  Clock
} from 'lucide-react';
import { clsx } from 'clsx';

// Mock 文档数据
const mockDocuments: Document[] = [
  {
    id: '1',
    userId: 'user-1',
    sourceType: 'notion',
    sourceId: 'notion-123',
    title: 'Product Requirements Document - MindMesh',
    content: 'This document outlines the product requirements for MindMesh, including user stories, features, and acceptance criteria. The core features include knowledge graph visualization, AI-powered insights, and multi-source integration.',
    metadata: { tags: ['product', 'requirements'] },
    isIndexed: true,
    createdAt: '2025-03-10T10:00:00Z',
    updatedAt: '2025-03-12T08:30:00Z',
  },
  {
    id: '2',
    userId: 'user-1',
    sourceType: 'local',
    title: 'Technical Architecture Overview',
    content: 'The technical architecture includes Next.js frontend with App Router, Node.js backend services, PostgreSQL for structured data, Neo4j for knowledge graphs, and Pinecone for semantic search.',
    metadata: { tags: ['technical', 'architecture'] },
    isIndexed: true,
    createdAt: '2025-03-09T14:00:00Z',
    updatedAt: '2025-03-11T16:00:00Z',
  },
  {
    id: '3',
    userId: 'user-1',
    sourceType: 'notion',
    title: 'User Research Findings Q1 2025',
    content: 'Based on user interviews with 50 participants, we identified key pain points: information silos, fragmented knowledge, and difficulty discovering connections between ideas.',
    metadata: { tags: ['research', 'ux'] },
    isIndexed: true,
    createdAt: '2025-03-08T09:00:00Z',
    updatedAt: '2025-03-10T11:00:00Z',
  },
  {
    id: '4',
    userId: 'user-1',
    sourceType: 'dropbox',
    title: 'AI Integration Strategy Document',
    content: 'We plan to use OpenAI GPT-4 for entity extraction, relationship mapping, and semantic search capabilities. Claude 3.5 will handle complex reasoning and content summarization.',
    metadata: { tags: ['AI', 'strategy'] },
    isIndexed: true,
    createdAt: '2025-03-07T13:00:00Z',
    updatedAt: '2025-03-09T15:00:00Z',
  },
  {
    id: '5',
    userId: 'user-1',
    sourceType: 'local',
    title: 'Marketing Plan Q1 2025',
    content: 'The marketing strategy focuses on three pillars: content marketing through blog posts and tutorials, community building on Discord and Reddit, and product-led growth through a free tier with generous limits.',
    metadata: { tags: ['marketing', 'growth'] },
    isIndexed: false,
    createdAt: '2025-03-06T10:00:00Z',
    updatedAt: '2025-03-08T12:00:00Z',
  },
];

export default function DocumentList() {
  const [documents] = useState<Document[]>(mockDocuments);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'indexed' | 'unindexed'>('all');
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);

  const filteredDocs = documents.filter(doc => {
    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!doc.title.toLowerCase().includes(query) && 
          !doc.content.toLowerCase().includes(query)) {
        return false;
      }
    }
    
    // 状态过滤
    if (filter === 'indexed' && !doc.isIndexed) return false;
    if (filter === 'unindexed' && doc.isIndexed) return false;
    
    return true;
  });

  const getSourceIcon = (sourceType: string) => {
    switch (sourceType) {
      case 'notion': return '📝';
      case 'dropbox': return '📦';
      case 'gdocs': return '📄';
      case 'local': return '📁';
      default: return '📄';
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Toolbar */}
      <div className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-medium">Documents</h2>
          <span className="text-xs text-slate-500">{documents.length} total</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents..."
              className="w-64 pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-700 border-0 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-100 dark:bg-slate-700 border-0 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All</option>
            <option value="indexed">Indexed</option>
            <option value="unindexed">Unindexed</option>
          </select>

          {/* Add Button */}
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors">
            <Plus className="w-4 h-4" />
            Add Document
          </button>
        </div>
      </div>

      {/* Document List */}
      <div className="flex-1 overflow-auto p-4">
        <div className="grid gap-3">
          {filteredDocs.map(doc => (
            <div
              key={doc.id}
              onClick={() => setSelectedDoc(doc)}
              className={clsx(
                'p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors cursor-pointer',
                selectedDoc?.id === doc.id && 'border-primary ring-2 ring-primary/20'
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <span className="text-2xl">{getSourceIcon(doc.sourceType)}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{doc.title}</h3>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                      {extractSummary(doc.content, 120)}
                    </p>
                    
                    {/* Meta */}
                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatRelativeTime(doc.updatedAt)}
                      </span>
                      <span className={clsx(
                        'px-2 py-0.5 rounded',
                        doc.isIndexed 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      )}>
                        {doc.isIndexed ? 'Indexed' : 'Pending'}
                      </span>
                      {(doc.metadata as any)?.tags && (
                        <div className="flex items-center gap-1">
                          {(((doc.metadata as any).tags as string[]) || []).slice(0, 2).map(tag => (
                            <span key={tag} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 ml-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); }}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); }}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4 text-slate-400" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); }}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredDocs.length === 0 && (
            <div className="text-center py-12 text-slate-500">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No documents found</p>
              <p className="text-sm mt-1">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </div>

      {/* Document Preview Panel */}
      {selectedDoc && (
        <div className="w-96 bg-white dark:bg-slate-800 border-l border-slate-200 dark:border-slate-700 p-4 overflow-auto">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-medium">Preview</h3>
            <button
              onClick={() => setSelectedDoc(null)}
              className="text-slate-400 hover:text-slate-600"
            >
              ×
            </button>
          </div>
          
          <h4 className="font-medium text-lg mb-2">{selectedDoc.title}</h4>
          <div className="text-xs text-slate-500 mb-4">
            Updated {formatRelativeTime(selectedDoc.updatedAt)}
          </div>
          
          <div className="prose prose-sm dark:prose-invert">
            <p>{selectedDoc.content}</p>
          </div>

          <button className="w-full mt-4 py-2 bg-primary hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors">
            View in Graph
          </button>
        </div>
      )}
    </div>
  );
}
