import React from 'react';
import { useGame } from '../lib/useGame';

export const YearSummaryModal = () => {
  const { state, dispatch } = useGame();
  
  if (!state.showYearSummary) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-popover border border-popover-border w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[80vh] flex flex-col">
        <div className="text-center mb-6 shrink-0">
          <h2 className="text-3xl font-display font-black mb-1">Age {state.character.age}</h2>
          <p className="text-muted-foreground">Year in Review</p>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 mb-6 min-h-[200px]">
          {state.yearSummary.length > 0 ? (
            state.yearSummary.map(event => (
              <div key={event.id} className="flex gap-3 bg-secondary/50 p-3 rounded-xl border border-white/5">
                <span className="text-2xl shrink-0">{event.icon}</span>
                <p className="text-sm leading-snug self-center">{event.description}</p>
              </div>
            ))
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground italic">
              Nothing notable happened this year.
            </div>
          )}
        </div>

        <button 
          onClick={() => dispatch({ type: 'CLOSE_YEAR_SUMMARY' })}
          className="w-full shrink-0 bg-white text-black font-bold text-lg py-4 rounded-xl active:scale-95 transition-transform"
        >
          Continue
        </button>
      </div>
    </div>
  );
};
