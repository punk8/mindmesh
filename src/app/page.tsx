'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/lib/store';
import AuthScreen from '@/components/AuthScreen';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const { isAuthenticated, isLoading, hydrated } = useAuthStore();
  const router = useRouter();

  // 等待 hydration 完成
  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to dark-slate-100:from-slate-900 dark:to-slate-800">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // 未登录时，显示登录页面
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to dark-slate-100:from-slate-900 dark:to-slate-800">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  // 已登录显示 Dashboard，未登录显示登录/注册页面
  return isAuthenticated ? <Dashboard /> : <AuthScreen />;
}
