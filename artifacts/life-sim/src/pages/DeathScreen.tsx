import React from 'react';
import { useGame } from '../lib/useGame';

export const DeathScreen = () => {
  const { state, dispatch } = useGame();
  const { character, education, career, relationships, assets } = state;

  const totalWealth = character.money + assets.reduce((s, a) => s + a.value, 0);

  return (
    <div className="min-h-[100dvh] flex flex-col p-6 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-black pointer-events-none" />
      
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full relative z-10 space-y-8 animate-in slide-in-from-bottom-8 duration-1000">
        <div className="text-center">
          <div className="text-8xl mb-6">💀</div>
          <h1 className="text-4xl font-display font-black mb-2">{character.name}</h1>
          <p className="text-xl text-red-400 font-bold mb-1">Died at Age {character.age}</p>
          <p className="text-muted-foreground">Cause: {character.causeOfDeath}</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-center font-display font-bold text-xl mb-6 tracking-widest uppercase text-white/50">Life Summary</h2>
          
          <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-muted-foreground flex items-center gap-2"><span>🎓</span> Education</span>
            <span className="font-bold">{education.stage === 'graduated' ? education.subject : education.stage}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-muted-foreground flex items-center gap-2"><span>💼</span> Best Job</span>
            <span className="font-bold">{career.jobHistory.length > 0 ? career.jobHistory[career.jobHistory.length - 1].title : 'Unemployed'}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-muted-foreground flex items-center gap-2"><span>💕</span> Marriages</span>
            <span className="font-bold">{state.events.filter(e => e.description.includes('Got married')).length}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-muted-foreground flex items-center gap-2"><span>👶</span> Children</span>
            <span className="font-bold">{relationships.children.length}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-muted-foreground flex items-center gap-2"><span>💰</span> Net Worth</span>
            <span className="font-bold text-green-400">${totalWealth.toLocaleString()}</span>
          </div>
        </div>

        <button 
          onClick={() => dispatch({ type: 'RESET_GAME' })}
          className="w-full py-5 rounded-2xl bg-white text-black font-black text-xl hover:bg-gray-200 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
        >
          🔄 Start New Life
        </button>
      </div>
    </div>
  );
};
