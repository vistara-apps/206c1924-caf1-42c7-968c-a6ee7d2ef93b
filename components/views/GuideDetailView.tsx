'use client';

import { useState } from 'react';
import { ArrowLeft, Download, Share2, Globe } from 'lucide-react';
import { Guide } from '@/lib/types';
import { EMERGENCY_SCRIPTS } from '@/lib/constants';

interface GuideDetailViewProps {
  guide: Guide;
  onBack: () => void;
  isPurchased: boolean;
  onPurchase: (guide: Guide) => void;
}

export function GuideDetailView({ guide, onBack, isPurchased, onPurchase }: GuideDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'rights' | 'dos' | 'donts' | 'scripts'>('rights');

  const canView = isPurchased || !guide.isPremium;
  const emergencyScripts = EMERGENCY_SCRIPTS[guide.language];

  const tabs = [
    { id: 'rights' as const, label: 'Your Rights', count: guide.content.rights.length },
    { id: 'dos' as const, label: 'Do', count: guide.content.dos.length },
    { id: 'donts' as const, label: "Don't", count: guide.content.donts.length },
    { id: 'scripts' as const, label: 'What to Say', count: guide.content.scripts.length },
  ];

  if (!canView) {
    return (
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-200"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
        </div>

        {/* Premium Content Locked */}
        <div className="glass-card p-8 text-center">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Download size={32} className="text-accent" />
          </div>
          
          <h2 className="text-xl font-bold text-text-primary mb-2">
            {guide.content.title}
          </h2>
          
          <p className="text-text-secondary mb-6">
            {guide.content.summary}
          </p>

          <div className="bg-accent/10 p-4 rounded-lg mb-6">
            <p className="text-accent font-medium mb-2">Premium Guide</p>
            <p className="text-sm text-text-secondary">
              Get instant access to state-specific legal information and scripts
            </p>
          </div>

          <button
            onClick={() => onPurchase(guide)}
            className="btn-accent w-full"
          >
            Purchase for ${guide.price}
          </button>

          <p className="text-xs text-text-secondary mt-4">
            One-time purchase • Instant access • Money-back guarantee
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-200"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
        
        <div className="flex items-center space-x-2">
          {guide.language === 'es' && (
            <Globe size={20} className="text-text-secondary" />
          )}
          <button className="text-primary hover:text-primary/80 transition-colors duration-200">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Guide Header */}
      <div className="glass-card p-6">
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          {guide.content.title}
        </h1>
        <p className="text-text-secondary mb-4">
          {guide.content.summary}
        </p>
        <div className="flex items-center space-x-4 text-sm">
          <span className="px-2 py-1 bg-primary/10 text-primary rounded-full">
            {guide.state}
          </span>
          <span className="px-2 py-1 bg-gray-100 text-text-secondary rounded-full">
            {guide.language.toUpperCase()}
          </span>
          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full">
            v{guide.version}
          </span>
        </div>
      </div>

      {/* Emergency Info */}
      <div className="glass-card p-4 border-l-4 border-red-500">
        <h3 className="font-semibold text-text-primary mb-2">🚨 Emergency</h3>
        <p className="text-sm text-text-secondary">
          {guide.content.emergencyInfo}
        </p>
      </div>

      {/* Tabs */}
      <div className="glass-card">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'rights' && (
            <div className="space-y-3">
              {guide.content.rights.map((right, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                    ✓
                  </div>
                  <p className="text-text-primary">{right}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'dos' && (
            <div className="space-y-3">
              {guide.content.dos.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                    ✓
                  </div>
                  <p className="text-text-primary">{item}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'donts' && (
            <div className="space-y-3">
              {guide.content.donts.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-red-100 text-red-800 rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                    ✗
                  </div>
                  <p className="text-text-primary">{item}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'scripts' && (
            <div className="space-y-4">
              {guide.content.scripts.map((script, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-text-secondary mb-2">
                    {script.situation}
                  </p>
                  <p className="text-text-primary font-medium">
                    "{script.response}"
                  </p>
                </div>
              ))}
              
              {/* Emergency Scripts */}
              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-medium text-text-primary mb-3">Emergency Scripts</h4>
                <div className="space-y-3">
                  {Object.entries(emergencyScripts).map(([key, script]) => (
                    <div key={key} className="bg-red-50 p-3 rounded-lg border border-red-200">
                      <p className="text-text-primary font-medium text-sm">
                        "{script}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
