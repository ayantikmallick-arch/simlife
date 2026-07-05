import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { GameState } from './types';
import { gameReducer, GameAction } from './gameReducer';

const LOCAL_STORAGE_KEY = 'life_sim_save';

const defaultState: GameState = {
  character: {
    name: 'New Player',
    age: -1, // Use -1 to denote "not started"
    gender: 'male',
    gpa: 0,
    health: 100,
    happiness: 100,
    money: 0,
    isAlive: true,
  },
  education: { stage: 'none', yearsCompleted: 0, gpaHistory: [] },
  career: { jobHistory: [], yearsAtJob: 0 },
  relationships: { parents: [], siblings: [], children: [], pets: [] },
  assets: [],
  events: [],
  yearSummary: [],
  showYearSummary: false
};

interface GameContextProps {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

export const GameContext = createContext<GameContextProps | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, defaultState, (initial) => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load save', e);
    }
    return initial;
  });

  useEffect(() => {
    if (state.character.age === -1) {
      // Special case: RESET_GAME was called, reset to default state but keep it uninitialized so Create screen shows
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } else {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

