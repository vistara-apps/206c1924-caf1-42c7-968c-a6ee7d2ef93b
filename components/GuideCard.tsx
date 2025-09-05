'use client';

import { Guide } from '@/lib/types';
import { Lock, Globe } from 'lucide-react';

interface GuideCardProps {
  guide: Guide;
  variant?: 'default' | 'compact';
  onSelect: (guide: Guide) => void;
  isPurchased?: boolean;
}

export function GuideCard({ 
  guide, 
  variant = 'default', 
  onSelect, 
  isPurchased = false 
}: GuideCardProps) {
  const isCompact = variant === 'compact';
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'traffic-stop': return '🚗';
      case 'home-encounter': return '🏠';
      case 'street-interaction': return '🚶';
      case 'arrest': return '⚖️';
      default: return '📋';
    }
  };

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case 'traffic-stop': return 'Traffic Stop';
      case 'home-encounter': return 'Home Encounter';
      case 'street-interaction': return 'Street Interaction';
      case 'arrest': return 'Arrest Situation';
      default: return 'Guide';
    }
  };

  return (
    <div
      onClick={() => onSelect(guide)}
      className={`glass-card p-4 cursor-pointer hover:shadow-lg transition-all duration-200 ${
        isCompact ? 'min-w-[200px]' : 'w-full'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{getCategoryIcon(guide.category)}</span>
          <div>
            <h3 className={`font-semibold text-text-primary ${
              isCompact ? 'text-sm' : 'text-base'
            }`}>
              {getCategoryTitle(guide.category)}
            </h3>
            <p className={`text-text-secondary ${
              isCompact ? 'text-xs' : 'text-sm'
            }`}>
              {guide.state} • {guide.language.toUpperCase()}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {guide.language === 'es' && (
            <Globe size={16} className="text-text-secondary" />
          )}
          {guide.isPremium && !isPurchased && (
            <div className="flex items-center space-x-1">
              <Lock size={14} className="text-accent" />
              <span className="text-xs text-accent font-medium">
                ${guide.price}
              </span>
            </div>
          )}
        </div>
      </div>

      {!isCompact && (
        <p className="text-sm text-text-secondary mb-3">
          {guide.content.summary}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            isPurchased || !guide.isPremium
              ? 'bg-green-100 text-green-800'
              : 'bg-accent/10 text-accent'
          }`}>
            {isPurchased || !guide.isPremium ? 'Available' : 'Premium'}
          </span>
        </div>
        
        <button className="text-primary text-sm font-medium hover:text-primary/80 transition-colors duration-200">
          {isPurchased || !guide.isPremium ? 'View Guide' : 'Purchase'}
        </button>
      </div>
    </div>
  );
}
