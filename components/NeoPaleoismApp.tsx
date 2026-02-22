'use client';

import React, { useState } from 'react';
import { useProgress } from '@/hooks/useProgress';
import { HomeTab } from '@/components/HomeTab';
import { LearnTab } from '@/components/LearnTab';
import { SectionDetail } from '@/components/SectionDetail';
import { ProfileTab } from '@/components/ProfileTab';
import {
  RiHomeLine,
  RiHomeFill,
  RiBookOpenLine,
  RiBookOpenFill,
  RiUserLine,
  RiUserFill,
} from 'react-icons/ri';

type Tab = 'home' | 'learn' | 'profile';

export default function NeoPaleoismApp() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedSectionId, setSelectedSectionId] = useState<number | null>(null);

  const {
    progress,
    completedCount,
    nextRecommended,
    certLabel,
    handleSaveDraft,
    handleSubmit,
    handleEdit,
    handleMarkCompleted,
    toggleAdminMode,
    toggleNaturepunksInterest,
  } = useProgress();

  if (!progress) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-2">
          <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const navigateToSection = (sectionId: number) => {
    setSelectedSectionId(sectionId);
    setActiveTab('learn');
  };

  const navigateToLearn = () => {
    setSelectedSectionId(null);
    setActiveTab('learn');
  };

  const tabs: { key: Tab; label: string; icon: React.ElementType; activeIcon: React.ElementType }[] = [
    { key: 'home', label: 'Home', icon: RiHomeLine, activeIcon: RiHomeFill },
    { key: 'learn', label: 'Learn', icon: RiBookOpenLine, activeIcon: RiBookOpenFill },
    { key: 'profile', label: 'Profile', icon: RiUserLine, activeIcon: RiUserFill },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-6 md:pt-16">
        <div className="max-w-2xl mx-auto px-4 py-6">
          {activeTab === 'home' && (
            <HomeTab
              progress={progress}
              completedCount={completedCount}
              nextRecommended={nextRecommended}
              certLabel={certLabel}
              onNavigateToSection={navigateToSection}
              onNavigateToLearn={navigateToLearn}
            />
          )}

          {activeTab === 'learn' && selectedSectionId !== null && (
            <SectionDetail
              sectionId={selectedSectionId}
              progress={progress}
              onBack={() => setSelectedSectionId(null)}
              onSubmit={handleSubmit}
              onSaveDraft={handleSaveDraft}
              onEdit={handleEdit}
              onMarkCompleted={handleMarkCompleted}
              onNavigateToSection={navigateToSection}
            />
          )}

          {activeTab === 'learn' && selectedSectionId === null && (
            <LearnTab
              progress={progress}
              onSelectSection={(id) => setSelectedSectionId(id)}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileTab
              progress={progress}
              completedCount={completedCount}
              certLabel={certLabel}
              onToggleAdminMode={toggleAdminMode}
              onToggleNaturepunksInterest={toggleNaturepunksInterest}
            />
          )}
        </div>
      </main>

      {/* Bottom Tab Navigation (mobile) / Top nav (desktop) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t md:top-0 md:bottom-auto md:border-t-0 md:border-b">
        <div className="max-w-2xl mx-auto flex items-center justify-around h-16 px-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            const Icon = isActive ? tab.activeIcon : tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  if (tab.key !== 'learn') setSelectedSectionId(null);
                }}
                className={`flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors ${
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[11px] font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
