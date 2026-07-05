import React, { useState } from 'react';
import { useGame } from '../../lib/useGame';
import { Card, ActionButton, ProgressBar, Modal } from '../ui/Shared';

const getAvatar = (age: number, gender: 'male' | 'female') => {
  if (age < 3) return '👶';
  if (age < 13) return '🧒';
  if (age < 18) return '🧑';
  if (age < 60) return gender === 'male' ? '👨' : '👩';
  return gender === 'male' ? '👴' : '👵';
};

export const LifeTab = () => {
  const { state, dispatch } = useGame();
  const { character, assets } = state;
  const [showBuyModal, setShowBuyModal] = useState(false);

  const handleNextYear = () => {
    dispatch({ type: 'NEXT_YEAR' });
  };

  const totalAssetsValue = assets.reduce((sum, a) => sum + a.value, 0);

  return (
    <div className="space-y-6 pb-32 animate-in slide-in-from-bottom-4 duration-300">
      <div className="flex flex-col items-center pt-8 pb-4">
        <div className="text-6xl mb-4 bg-secondary w-24 h-24 flex items-center justify-center rounded-full shadow-lg border-2 border-primary/20 relative">
          {getAvatar(character.age, character.gender)}
          <div className="absolute -bottom-2 -right-2 bg-primary text-xs font-bold px-2 py-1 rounded-full shadow">
            GPA: {character.gpa.toFixed(2)}
          </div>
        </div>
        <h1 className="text-2xl font-display font-bold">
          {character.name}, Age {character.age}
        </h1>
      </div>

      <Card className="space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-sm font-bold">
            <span className="flex items-center gap-1">❤️ Health</span>
          </div>
          <ProgressBar value={character.health} colorClass="bg-green-500" />
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between text-sm font-bold">
            <span className="flex items-center gap-1">😊 Happiness</span>
          </div>
          <ProgressBar value={character.happiness} colorClass="bg-yellow-500" />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-2">
          <div className="bg-secondary/50 rounded-xl p-3 border border-white/5 flex flex-col items-center justify-center">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Money</span>
            <span className="text-xl font-bold text-blue-400">${character.money.toLocaleString()}</span>
          </div>
          <div className="bg-secondary/50 rounded-xl p-3 border border-white/5 flex flex-col items-center justify-center">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Assets</span>
            <span className="text-xl font-bold text-purple-400">${totalAssetsValue.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground">({assets.length} items)</span>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <h3 className="font-display font-bold text-lg px-1">Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <ActionButton 
            icon="🏥" 
            label="Visit Doctor ($200)" 
            variant="secondary"
            disabled={character.money < 200 || character.health >= 100}
            onClick={() => dispatch({ type: 'VISIT_DOCTOR' })} 
          />
          <ActionButton 
            icon="🎉" 
            label="Go Out ($50)" 
            variant="secondary"
            disabled={character.money < 50 || character.happiness >= 100 || character.age < 15}
            onClick={() => dispatch({ type: 'GO_OUT' })} 
          />
          <ActionButton 
            icon="🏋️" 
            label="Exercise" 
            variant="secondary"
            disabled={character.health >= 100 && character.happiness >= 100}
            onClick={() => dispatch({ type: 'EXERCISE' })} 
          />
          <ActionButton 
            icon="🛒" 
            label="Buy Assets" 
            variant="secondary"
            onClick={() => setShowBuyModal(true)} 
          />
        </div>
      </div>

      <div className="fixed bottom-20 left-0 right-0 px-4 max-w-md mx-auto z-40 pb-safe">
        <button
          onClick={handleNextYear}
          className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold text-xl py-5 rounded-2xl shadow-[0_10px_30px_rgba(168,85,247,0.4)] active:scale-95 transition-all duration-200 border border-white/20 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-active:translate-y-0 transition-transform duration-200"></div>
          <span className="relative z-10 flex items-center justify-center gap-2">
            ➡️ Next Year
          </span>
        </button>
      </div>

      <Modal isOpen={showBuyModal} onClose={() => setShowBuyModal(false)} title="Buy Assets">
        <div className="space-y-3">
          <ActionButton 
            icon="🏠" 
            label="Small House ($250,000)" 
            variant="secondary"
            disabled={character.money < 250000}
            onClick={() => {
              dispatch({ type: 'BUY_ASSET', payload: { type: 'house', cost: 250000, name: 'Small House' } });
              setShowBuyModal(false);
            }} 
          />
          <ActionButton 
            icon="🚗" 
            label="Used Car ($15,000)" 
            variant="secondary"
            disabled={character.money < 15000}
            onClick={() => {
              dispatch({ type: 'BUY_ASSET', payload: { type: 'car', cost: 15000, name: 'Used Car' } });
              setShowBuyModal(false);
            }} 
          />
          <ActionButton 
            icon="📈" 
            label="Stock Portfolio ($5,000)" 
            variant="secondary"
            disabled={character.money < 5000}
            onClick={() => {
              dispatch({ type: 'BUY_ASSET', payload: { type: 'investment', cost: 5000, name: 'Index Funds' } });
              setShowBuyModal(false);
            }} 
          />
        </div>
      </Modal>
    </div>
  );
};
