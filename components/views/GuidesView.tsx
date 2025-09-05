'use client';

import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { GuideCard } from '../GuideCard';
import { LanguageSelector } from '../LanguageSelector';
import { StateSelector } from '../StateSelector';
import { mockGuides, mockUser } from '@/lib/mock-data';
import { Guide } from '@/lib/types';
import { GUIDE_CATEGORIES } from '@/lib/constants';

interface GuidesViewProps {
  onSelectGuide: (guide: Guide) => void;
}

export function GuidesView({ onSelectGuide }: GuidesViewProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'es'>(mockUser.preferredLanguage);
  const [selectedState, setSelectedState] = useState(mockUser.state);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filter guides based on current selections
  const filteredGuides = mockGuides.filter(guide => {
    const matchesLanguage = guide.language === selectedLanguage;
    const matchesState = guide.state === selectedState;
    const matchesCategory = selectedCategory === 'all' || guide.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      guide.content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.content.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesLanguage && matchesState && matchesCategory && matchesSearch;
  });

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Know Your Rights</h2>
        <p className="text-text-secondary">
          State-specific guides for police interactions
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
        <input
          type="text"
          placeholder="Search guides..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-surface border border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-200"
        />
      </div>

      {/* Filters Toggle */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-200"
        >
          <Filter size={20} />
          <span>Filters</span>
        </button>
        <span className="text-sm text-text-secondary">
          {filteredGuides.length} guide{filteredGuides.length !== 1 ? 's' : ''} found
        </span>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="glass-card p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Language
            </label>
            <LanguageSelector
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              State
            </label>
            <StateSelector
              selectedState={selectedState}
              onStateChange={setSelectedState}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                }`}
              >
                All Categories
              </button>
              {GUIDE_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                  }`}
                >
                  {category.icon} {category.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Guides List */}
      <div className="space-y-4">
        {filteredGuides.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-text-secondary mb-2">No guides found</p>
            <p className="text-sm text-text-secondary">
              Try adjusting your filters or search terms
            </p>
          </div>
        ) : (
          filteredGuides.map((guide) => (
            <GuideCard
              key={guide.guideId}
              guide={guide}
              onSelect={onSelectGuide}
              isPurchased={mockUser.purchasedGuides.includes(guide.guideId)}
            />
          ))
        )}
      </div>
    </div>
  );
}
