'use client';

import { useState } from 'react';
import { Shield, Video, BookOpen, AlertTriangle } from 'lucide-react';
import { GuideCard } from '../GuideCard';
import { mockGuides, mockUser } from '@/lib/mock-data';
import { Guide, AppView } from '@/lib/types';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  onSelectGuide: (guide: Guide) => void;
}

export function HomeView({ onNavigate, onSelectGuide }: HomeViewProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'es'>(mockUser.preferredLanguage);
  
  // Filter guides for user's state and language
  const availableGuides = mockGuides.filter(
    guide => guide.state === mockUser.state && guide.language === selectedLanguage
  );

  const quickActions = [
    {
      id: 'record',
      title: 'Start Recording',
      description: 'Document your interaction',
      icon: Video,
      color: 'bg-red-500',
      action: () => onNavigate('record'),
    },
    {
      id: 'guides',
      title: 'Know Your Rights',
      description: 'View state-specific guides',
      icon: BookOpen,
      color: 'bg-primary',
      action: () => onNavigate('guides'),
    },
    {
      id: 'emergency',
      title: 'Emergency Alert',
      description: 'Alert trusted contacts',
      icon: AlertTriangle,
      color: 'bg-accent',
      action: () => onNavigate('record'),
    },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <div className="glass-card p-6 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield size={32} className="text-primary" />
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">
          Stay Safe, Know Your Rights
        </h2>
        <p className="text-text-secondary">
          Quick access to legal information and recording tools for police interactions
        </p>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={action.action}
                className="glass-card p-4 flex items-center space-x-4 hover:shadow-lg transition-all duration-200"
              >
                <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="font-medium text-text-primary">{action.title}</h4>
                  <p className="text-sm text-text-secondary">{action.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Guides */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Featured Guides</h3>
          <button
            onClick={() => onNavigate('guides')}
            className="text-primary text-sm font-medium hover:text-primary/80 transition-colors duration-200"
          >
            View All
          </button>
        </div>
        
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {availableGuides.slice(0, 3).map((guide) => (
            <GuideCard
              key={guide.guideId}
              guide={guide}
              variant="compact"
              onSelect={onSelectGuide}
              isPurchased={mockUser.purchasedGuides.includes(guide.guideId)}
            />
          ))}
        </div>
      </div>

      {/* Safety Tip */}
      <div className="glass-card p-4 border-l-4 border-accent">
        <h4 className="font-medium text-text-primary mb-2">💡 Safety Tip</h4>
        <p className="text-sm text-text-secondary">
          Always remain calm and polite during police interactions. Your safety is the top priority.
        </p>
      </div>
    </div>
  );
}
