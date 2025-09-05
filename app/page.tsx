'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { AppShell } from '@/components/AppShell';
import { HomeView } from '@/components/views/HomeView';
import { GuidesView } from '@/components/views/GuidesView';
import { RecordView } from '@/components/views/RecordView';
import { HistoryView } from '@/components/views/HistoryView';
import { SettingsView } from '@/components/views/SettingsView';
import { GuideDetailView } from '@/components/views/GuideDetailView';
import { AppView, Guide } from '@/lib/types';
import { mockUser } from '@/lib/mock-data';

export default function RightsCardApp() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleViewChange = (view: AppView) => {
    setCurrentView(view);
    setSelectedGuide(null);
  };

  const handleSelectGuide = (guide: Guide) => {
    setSelectedGuide(guide);
  };

  const handleBackFromGuide = () => {
    setSelectedGuide(null);
  };

  const handlePurchaseGuide = async (guide: Guide) => {
    // Simulate purchase process
    console.log('Purchasing guide:', guide.guideId);
    
    // In a real app, this would:
    // 1. Process payment via Stripe
    // 2. Update user's purchased guides
    // 3. Grant access to the guide
    
    alert(`Guide purchased successfully! You now have access to ${guide.content.title}`);
    setSelectedGuide(null);
  };

  const renderCurrentView = () => {
    if (selectedGuide) {
      return (
        <GuideDetailView
          guide={selectedGuide}
          onBack={handleBackFromGuide}
          isPurchased={mockUser.purchasedGuides.includes(selectedGuide.guideId)}
          onPurchase={handlePurchaseGuide}
        />
      );
    }

    switch (currentView) {
      case 'home':
        return (
          <HomeView
            onNavigate={handleViewChange}
            onSelectGuide={handleSelectGuide}
          />
        );
      case 'guides':
        return <GuidesView onSelectGuide={handleSelectGuide} />;
      case 'record':
        return <RecordView />;
      case 'history':
        return <HistoryView />;
      case 'settings':
        return <SettingsView />;
      default:
        return (
          <HomeView
            onNavigate={handleViewChange}
            onSelectGuide={handleSelectGuide}
          />
        );
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={handleViewChange}>
      {renderCurrentView()}
    </AppShell>
  );
}
