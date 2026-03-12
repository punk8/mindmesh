'use client';

import { useUIStore, useGraphStore } from '@/lib/store';
import { Network, FileText, Sparkles, PanelLeftClose, PanelLeft } from 'lucide-react';
import { clsx } from 'clsx';

export default function Header({ 
  user, 
  onLogout,
  onSearch 
}: { 
  user: any; 
  onLogout: () => void;
  onSearch: () => void;
}) {
  const { sidebarOpen, toggleSidebar, currentView, setCurrentView } = useUIStore();

  const navItems = [
    { id: 'graph' as const, label: 'Knowledge Graph', icon: Network },
    { id: 'documents' as const, label: 'Documents', icon: FileText },
    { id: 'insights' as const, label: 'AI Insights', icon: Sparkles },
  ];

  return (
    <header className="h-14 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4">
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {sidebarOpen ? (
            <PanelLeftClose className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          ) : (
            <PanelLeft className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          )}
        </button>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 p-1 rounded-lg">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={clsx(
                  'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                  isActive
                    ? 'bg-white dark:bg-slate-600 text-primary shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right: Search + User */}
      <div className="flex items-center gap-3">
        <button
          onClick={onSearch}
          className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-sm text-slate-600 dark:text-slate-400 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span>Search...</span>
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded text-xs">
            ⌘K
          </kbd>
        </button>

        {/* User Menu */}
        <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-700">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-medium">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <button
            onClick={onLogout}
            className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
