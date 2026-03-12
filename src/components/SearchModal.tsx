'use client';

import { useState, useEffect, useRef } from 'react';
import { useGraphStore } from '@/lib/store';
import { semanticSearch, extractSummary } from '@/lib/utils';
import type { SearchResult } from '@/types';
import { Search, X, Loader2, FileText, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  onClose: () => void;
}

// Mock 文档数据
const mockDocuments = [
  { id: '1', title: 'Product Requirements Document', content: 'This document outlines the product requirements for MindMesh, including user stories, features, and acceptance criteria.' },
  { id: '2', title: 'Technical Architecture Overview', content: 'The technical architecture includes Next.js frontend, Node.js backend, PostgreSQL database, and integration with AI services.' },
  { id: '3', title: 'User Research Findings', content: 'Based on user interviews, we identified key pain points: information silos, fragmented knowledge, and difficulty discovering connections.' },
  { id: '4', title: 'AI Integration Strategy', content: 'We plan to use OpenAI GPT-4 for entity extraction, relationship mapping, and semantic search capabilities.' },
  { id: '5', title: 'Marketing Plan Q1 2025', content: 'The marketing strategy focuses on content marketing, community building, and product-led growth through free tier.' },
];

export default function SearchModal({ onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { nodes } = useGraphStore();

  useEffect(() => {
    inputRef.current?.focus();
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(i => Math.min(i + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(i => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        handleResultClick(results[selectedIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [results, selectedIndex, onClose]);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const searchResults = await semanticSearch(searchQuery, nodes as any, mockDocuments);
      setResults(searchResults);
      setSelectedIndex(0);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    // 防抖搜索
    const timeoutId = setTimeout(() => {
      handleSearch(value);
    }, 300);

    return () => clearTimeout(timeoutId);
  };

  const handleResultClick = (result: SearchResult) => {
    console.log('Navigate to:', result);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-800 rounded-xl shadow-2xl overflow-hidden animate-slide-in">
        {/* Search Input */}
        <div className="flex items-center gap-3 p-4 border-b border-slate-200 dark:border-slate-700">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleQueryChange}
            placeholder="Search your knowledge base..."
            className="flex-1 bg-transparent text-lg outline-none placeholder:text-slate-400"
          />
          {isSearching ? (
            <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
          ) : (
            <button
              onClick={onClose}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          )}
        </div>

        {/* Results */}
        <div className="max-h-[50vh] overflow-auto">
          {results.length > 0 ? (
            <div className="p-2">
              {results.map((result, index) => (
                <button
                  key={result.id}
                  onClick={() => handleResultClick(result)}
                  className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors ${
                    index === selectedIndex
                      ? 'bg-primary/10'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <FileText className="w-5 h-5 text-slate-400 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{result.title}</h4>
                    <p className="text-sm text-slate-500 line-clamp-2 mt-1">
                      {result.excerpt}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">
                        {result.type}
                      </span>
                      <span className="text-xs text-slate-400">
                        Relevance: {(result.relevance * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 mt-2" />
                </button>
              ))}
            </div>
          ) : query ? (
            <div className="p-8 text-center text-slate-500">
              {isSearching ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <p>Searching...</p>
                </div>
              ) : (
                <p>No results found for "{query}"</p>
              )}
            </div>
          ) : (
            <div className="p-4">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">
                Recent searches
              </p>
              {['AI integration', 'Product roadmap', 'User research'].map(term => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="w-full flex items-center gap-3 p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-left text-sm text-slate-600 dark:text-slate-400"
                >
                  <Search className="w-4 h-4" />
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">↑↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">↵</kbd>
              Open
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">esc</kbd>
              Close
            </span>
          </div>
          <span>Powered by AI</span>
        </div>
      </div>
    </div>
  );
}
