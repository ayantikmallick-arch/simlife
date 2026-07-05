import React, { useState } from 'react';
import { useGame } from '../lib/useGame';
import { LifeTab } from '../components/tabs/LifeTab';
import { EducationTab } from '../components/tabs/EducationTab';
import { CareerTab } from '../components/tabs/CareerTab';
import { RelationshipsTab } from '../components/tabs/RelationshipsTab';
import { EventsTab } from '../components/tabs/EventsTab';
import { MCQModal } from '../components/MCQModal';
import { YearSummaryModal } from '../components/YearSummaryModal';

const TABS = [
  { id: 'life', icon: '🏠', label: 'Life' },
  { id: 'education', icon: '📚', label: 'School' },
  { id: 'career', icon: '💼', label: 'Career' },
  { id: 'relationships', icon: '❤️', label: 'Social' },
  { id: 'events', icon: '📖', label: 'Log' },
];

export const Game = () => {
  const [activeTab, setActiveTab] = useState('life');

  return (
    <div className="min-h-[100dvh] flex flex-col max-w-md mx-auto w-full relative border-x border-white/5 bg-background/50 shadow-2xl">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 custom-scrollbar relative">
        {activeTab === 'life' && <LifeTab />}
        {activeTab === 'education' && <EducationTab />}
        {activeTab === 'career' && <CareerTab />}
        {activeTab === 'relationships' && <RelationshipsTab />}
        {activeTab === 'events' && <EventsTab />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-card/90 backdrop-blur-xl border-t border-card-border pb-safe pt-2 px-2 z-50">
        <div className="flex justify-around items-center">
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center w-16 p-2 rounded-xl transition-all duration-200 ${isActive ? 'bg-primary/20 text-primary scale-110' : 'text-muted-foreground hover:bg-white/5'}`}
              >
                <span className="text-2xl mb-1 filter drop-shadow-sm">{tab.icon}</span>
                <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <MCQModal />
      <YearSummaryModal />
    </div>
  );
};
