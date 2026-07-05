import React from 'react';
import { GameProvider } from './lib/GameContext';
import { useGame } from './lib/useGame';
import { StartScreen } from './pages/StartScreen';
import { Game } from './pages/Game';
import { DeathScreen } from './pages/DeathScreen';

const GameOrchestrator = () => {
  const { state } = useGame();

  if (state.character.age === -1) {
    return <StartScreen />;
  }

  if (!state.character.isAlive) {
    return <DeathScreen />;
  }

  return <Game />;
};

function App() {
  return (
    <GameProvider>
      <div className="bg-black text-white min-h-[100dvh] w-full font-sans antialiased overflow-hidden">
        <GameOrchestrator />
      </div>
    </GameProvider>
  );
}

export default App;
