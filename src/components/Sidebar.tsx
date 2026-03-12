'use client';

import { useUIStore, useGraphStore, useDocumentStore } from '@/lib/store';
import { 
  Plus, 
  Upload, 
  Link2, 
  Settings,
  ChevronRight,
  FileText,
  Folder,
  Database,
  Bell
} from 'lucide-react';
import { clsx } from 'clsx';

export default function Sidebar() {
  const { sidebarOpen, currentView } = useUIStore();
  const { nodes, edges } = useGraphStore();
  const { documents } = useDocumentStore();

  if (!sidebarOpen) {
    return null;
  }

  const stats = [
    { label: 'Nodes', value: nodes.length, icon: Folder, color: 'text-blue-500' },
    { label: 'Connections', value: edges.length, icon: Link2, color: 'text-purple-500' },
    { label: 'Documents', value: documents.length || 12, icon: FileText, color: 'text-green-500' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden">
      {/* Quick Actions */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Quick Actions
        </h3>
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-3 py-2 bg-primary hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors">
            <Plus className="w-4 h-4" />
            New Document
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-sm transition-colors">
            <Upload className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <span className="text-slate-700 dark:text-slate-300">Import Files</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Overview
        </h3>
        <div className="space-y-3">
          {stats.map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={clsx('w-4 h-4', stat.color)} />
                  <span className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</span>
                </div>
                <span className="text-sm font-medium">{stat.value}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Data Sources */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex-1 overflow-auto">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Data Sources
        </h3>
        <div className="space-y-2">
          {[
            { name: 'Notion', icon: '📝', connected: true },
            { name: 'Local Files', icon: '📁', connected: true },
            { name: 'Google Docs', icon: '📄', connected: false },
            { name: 'Dropbox', icon: '📦', connected: false },
          ].map(source => (
            <button
              key={source.name}
              className="w-full flex items-center justify-between px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <span>{source.icon}</span>
                <span className="text-sm text-slate-700 dark:text-slate-300">{source.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {source.connected ? (
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <Bell className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <span className="text-sm text-slate-700 dark:text-slate-300">Notifications</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <Settings className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <span className="text-sm text-slate-700 dark:text-slate-300">Settings</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
