import React from 'react';
import { useGame } from '../../lib/useGame';

export const EventsTab = () => {
  const { state } = useGame();
  const { events } = state;

  const categoryColors: Record<string, string> = {
    education: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    career: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    relationship: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    health: 'bg-green-500/20 text-green-400 border-green-500/30',
    family: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    finance: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    life: 'bg-white/10 text-white border-white/20'
  };

  return (
    <div className="space-y-4 pb-24 animate-in slide-in-from-bottom-4 duration-300">
      <div className="sticky top-0 bg-background/80 backdrop-blur-md py-4 z-10 -mx-4 px-4 border-b border-white/5">
        <h2 className="text-2xl font-display font-bold">Life Journal</h2>
        <p className="text-sm text-muted-foreground">{events.length} memories recorded</p>
      </div>
      
      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
        {events.map((event, i) => (
          <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Timeline dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-secondary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-xl">
              {event.icon}
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-white/5 bg-card/50 backdrop-blur shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-lg">{event.year}</span>
                <span className={`text-xs px-2 py-1 rounded-full border ${categoryColors[event.category]}`}>
                  Age {event.age}
                </span>
              </div>
              <p className="text-muted-foreground leading-snug">{event.description}</p>
            </div>
          </div>
        ))}
        {events.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No events recorded yet.
          </div>
        )}
      </div>
    </div>
  );
};
