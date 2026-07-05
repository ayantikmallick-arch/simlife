import React, { useState } from 'react';
import { useGame } from '../lib/useGame';
import { getRandomFemaleName, getRandomMaleName } from '../lib/constants';

export const StartScreen = () => {
  const { dispatch } = useGame();
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const handleRandomize = () => {
    setGender(Math.random() > 0.5 ? 'male' : 'female');
    setName(gender === 'male' ? getRandomMaleName() : getRandomFemaleName());
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch({ type: 'START_GAME', payload: { name, gender } });
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-700">
      <div className="mb-12">
        <div className="text-6xl mb-6">🌍</div>
        <h1 className="text-5xl font-display font-black tracking-tight bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent mb-4">
          Life Simulator
        </h1>
        <p className="text-lg text-muted-foreground">Live an entire lifetime in minutes.</p>
      </div>

      <form onSubmit={handleStart} className="w-full max-w-sm space-y-6 bg-card/50 p-8 rounded-3xl border border-white/10 backdrop-blur-md shadow-2xl">
        <div className="space-y-2">
          <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Character Name</label>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 bg-input px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary outline-none text-lg font-bold"
              placeholder="Enter name..."
              required
            />
            <button 
              type="button" 
              onClick={handleRandomize}
              className="px-4 bg-secondary rounded-xl text-xl hover:bg-secondary/80 active:scale-95 transition-all border border-secondary-border"
              title="Randomize"
            >
              🎲
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Gender</label>
          <div className="flex gap-3">
            <button 
              type="button"
              onClick={() => setGender('male')}
              className={`flex-1 py-4 rounded-xl border-2 font-bold text-lg flex items-center justify-center gap-2 transition-all ${gender === 'male' ? 'border-primary bg-primary/20 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'border-transparent bg-secondary text-muted-foreground'}`}
            >
              <span>👨</span> Male
            </button>
            <button 
              type="button"
              onClick={() => setGender('female')}
              className={`flex-1 py-4 rounded-xl border-2 font-bold text-lg flex items-center justify-center gap-2 transition-all ${gender === 'female' ? 'border-pink-500 bg-pink-500/20 text-white shadow-[0_0_15px_rgba(236,72,153,0.3)]' : 'border-transparent bg-secondary text-muted-foreground'}`}
            >
              <span>👩</span> Female
            </button>
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit"
            disabled={!name.trim()}
            className="w-full py-5 rounded-2xl bg-white text-black font-black text-xl hover:bg-gray-200 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          >
            Begin Life
          </button>
        </div>
      </form>
    </div>
  );
};
