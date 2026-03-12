'use client';

import { useState } from 'react';
import { formatRelativeTime } from '@/lib/utils';
import type { InsightCard } from '@/types';
import { 
  Sparkles, 
  Lightbulb, 
  ArrowRight, 
  Check,
  X,
  RefreshCw,
  TrendingUp,
  BookOpen,
  MessageCircle
} from 'lucide-react';
import { clsx } from 'clsx';

// Mock 洞察数据
const mockInsights: InsightCard[] = [
  {
    id: '1',
    userId: 'user-1',
    title: 'Related Concepts Found',
    content: 'Based on your recent documents, "AI Integration" appears to be strongly connected to "Product Strategy" and "User Research". You might want to explore these connections.',
    sourceNodeIds: ['node-3', 'node-5'],
    insightType: 'connection',
    isRead: false,
    createdAt: '2025-03-12T09:00:00Z',
  },
  {
    id: '2',
    userId: 'user-1',
    title: 'Document Summary Available',
    content: 'Your "Technical Architecture Overview" document has been processed. Here\'s a summary: The system uses Next.js for frontend, Node.js for backend, PostgreSQL for data, and integrates with OpenAI for AI features.',
    sourceNodeIds: ['node-1'],
    insightType: 'summary',
    isRead: false,
    createdAt: '2025-03-12T08:30:00Z',
  },
  {
    id: '3',
    userId: 'user-1',
    title: 'Suggested Reading',
    content: 'Based on your interest in "Knowledge Graph", we recommend reviewing "Neo4j Best Practices" and "Graph Database Architecture" which are related to your current research.',
    sourceNodeIds: ['node-7', 'node-12'],
    insightType: 'suggestion',
    isRead: true,
    createdAt: '2025-03-11T16:00:00Z',
  },
  {
    id: '4',
    userId: 'user-1',
    title: 'Question to Explore',
    content: 'You\'ve been researching AI integration strategies. Have you considered how the choice of embedding model affects search quality?',
    sourceNodeIds: [],
    insightType: 'question',
    isRead: true,
    createdAt: '2025-03-10T14:00:00Z',
  },
];

export default function InsightsPanel() {
  const [insights, setInsights] = useState(mockInsights);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredInsights = insights.filter(insight => {
    if (filter === 'unread') return !insight.isRead;
    return true;
  });

  const unreadCount = insights.filter(i => !i.isRead).length;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const markAsRead = (id: string) => {
    setInsights(prev => prev.map(i => 
      i.id === id ? { ...i, isRead: true } : i
    ));
  };

  const dismiss = (id: string) => {
    setInsights(prev => prev.filter(i => i.id !== id));
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'connection': return <TrendingUp className="w-5 h-5 text-purple-500" />;
      case 'summary': return <BookOpen className="w-5 h-5 text-blue-500" />;
      case 'suggestion': return <Lightbulb className="w-5 h-5 text-yellow-500" />;
      case 'question': return <MessageCircle className="w-5 h-5 text-green-500" />;
      default: return <Sparkles className="w-5 h-5 text-primary" />;
    }
  };

  const getInsightBg = (type: string) => {
    switch (type) {
      case 'connection': return 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800';
      case 'summary': return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      case 'suggestion': return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      case 'question': return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      default: return 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-sm font-medium">AI Insights</h2>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 bg-primary text-white text-xs rounded-full">
                {unreadCount} new
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-100 dark:bg-slate-700 border-0 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Insights</option>
            <option value="unread">Unread ({unreadCount})</option>
          </select>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-sm transition-colors disabled:opacity-50"
          >
            <RefreshCw className={clsx('w-4 h-4', isRefreshing && 'animate-spin')} />
            Refresh
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {isRefreshing ? (
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-3">
              <RefreshCw className="w-8 h-8 animate-spin text-primary" />
              <p className="text-slate-500">Analyzing your knowledge base...</p>
            </div>
          </div>
        ) : filteredInsights.length > 0 ? (
          <div className="grid gap-4 max-w-3xl">
            {filteredInsights.map(insight => (
              <div
                key={insight.id}
                className={clsx(
                  'p-5 rounded-xl border-2 transition-all',
                  getInsightBg(insight.insightType),
                  !insight.isRead && 'shadow-md'
                )}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white dark:bg-slate-800 rounded-lg">
                    {getInsightIcon(insight.insightType)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-medium">{insight.title}</h3>
                      <span className="text-xs text-slate-500 whitespace-nowrap">
                        {formatRelativeTime(insight.createdAt)}
                      </span>
                    </div>
                    
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                      {insight.content}
                    </p>
                    
                    {/* Source Tags */}
                    {insight.sourceNodeIds.length > 0 && (
                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-xs text-slate-500">Related to:</span>
                        {insight.sourceNodeIds.slice(0, 3).map((id, i) => (
                          <span 
                            key={i}
                            className="px-2 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs"
                          >
                            {id}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-4">
                      {!insight.isRead && (
                        <button
                          onClick={() => markAsRead(insight.id)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-sm transition-colors"
                        >
                          <Check className="w-4 h-4" />
                          Mark as read
                        </button>
                      )}
                      <button className="flex items-center gap-1 px-3 py-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors">
                        <ArrowRight className="w-4 h-4" />
                        Explore
                      </button>
                      <button
                        onClick={() => dismiss(insight.id)}
                        className="flex items-center gap-1 px-3 py-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-500 hover:text-red-500 rounded-lg text-sm transition-colors ml-auto"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <Sparkles className="w-12 h-12 mb-4 opacity-50" />
            <p>No insights available</p>
            <p className="text-sm mt-1">Add more documents to get AI-powered insights</p>
          </div>
        )}
      </div>
    </div>
  );
}
