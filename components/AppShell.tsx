'use client';

import { useState } from 'react';
import { Home, BookOpen, Video, History, Settings } from 'lucide-react';
import { AppView } from '@/lib/types';

interface AppShellProps {
  children: React.ReactNode;
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

export function AppShell({ children, currentView, onViewChange }: AppShellProps) {
  const navItems = [
    { id: 'home' as AppView, icon: Home, label: 'Home' },
    { id: 'guides' as AppView, icon: BookOpen, label: 'Guides' },
    { id: 'record' as AppView, icon: Video, label: 'Record' },
    { id: 'history' as AppView, icon: History, label: 'History' },
    { id: 'settings' as AppView, icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-bg flex flex-col max-w-lg mx-auto">
      {/* Header */}
      <header className="bg-surface shadow-card px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-primary">RightsCard</h1>
          <div className="text-sm text-text-secondary">
            Know Your Rights
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex flex-col items-center py-2 px-3 rounded-md transition-colors duration-200 ${
                  isActive
                    ? 'text-primary bg-primary/10'
                    : 'text-text-secondary hover:text-primary hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
