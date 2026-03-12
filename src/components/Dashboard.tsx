'use client';

import { useState, useEffect } from 'react';
import { useAuthStore, useUIStore, useGraphStore } from '@/lib/store';
import { generateMockGraphData } from '@/lib/utils';
import KnowledgeGraph from '@/components/KnowledgeGraph';
import Sidebar from '@/components/Sidebar';
import SearchModal from '@/components/SearchModal';
import Header from '@/components/Header';
import DocumentList from '@/components/DocumentList';
import InsightsPanel from '@/components/InsightsPanel';
import type { GraphData } from '@/types';
import { Network, FileText, Sparkles, Plus, Loader2 } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const { currentView, searchOpen, setSearchOpen } = useUIStore();
  const { setGraphData, isLoading } = useGraphStore();
  const [initializing, setInitializing] = useState(true);

  // 初始化图谱数据
  useEffect(() => {
    const initGraph = async () => {
      // 模拟加载数据
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockData = generateMockGraphData();
      setGraphData(
        mockData.nodes.map(n => ({
          id: n.id,
          userId: 'user-1',
          label: n.label,
          type: n.type as any,
          importance: n.val ? n.val / 15 : 0.5,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })),
        mockData.edges.map(e => ({
          id: `edge-${e.source}-${e.target}`,
          sourceId: e.source,
          targetId: e.target,
          relationType: e.relationType as any,
          weight: e.weight,
          confidence: 0.8,
          createdAt: new Date().toISOString(),
        }))
      );
      setInitializing(false);
    };
    initGraph();
  }, [setGraphData]);

  const renderContent = () => {
    if (initializing || isLoading) {
      return (
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p className="text-slate-600 dark:text-slate-400">
              {initializing ? 'Loading your knowledge graph...' : 'Processing...'}
            </p>
          </div>
        </div>
      );
    }

    switch (currentView) {
      case 'graph':
        return <KnowledgeGraph />;
      case 'documents':
        return <DocumentList />;
      case 'insights':
        return <InsightsPanel />;
      default:
        return <KnowledgeGraph />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <Header user={user} onLogout={logout} onSearch={() => setSearchOpen(true)} />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {renderContent()}
        </main>
      </div>

      {/* Search Modal */}
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
