import { useState, useEffect } from 'react';

const SAVE_KEY = "chronovault_progress";

interface GameState {
  unlockedVaults: number[];
  currentVault: number;
  hasSeenBoot: boolean;
}

const DEFAULT_STATE: GameState = {
  unlockedVaults: [],
  currentVault: 1,
  hasSeenBoot: false
};

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(() => {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load progress", e);
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const unlockVault = (id: number) => {
    setGameState(prev => {
      const unlockedVaults = [...new Set([...prev.unlockedVaults, id])];
      const nextVault = Math.max(prev.currentVault, id + 1);
      return { ...prev, unlockedVaults, currentVault: nextVault <= 10 ? nextVault : 10 };
    });
  };

  const markBootSeen = () => {
    setGameState(prev => ({ ...prev, hasSeenBoot: true }));
  };

  const resetProgress = () => {
    setGameState(DEFAULT_STATE);
  };

  return {
    gameState,
    unlockVault,
    markBootSeen,
    resetProgress,
    hasProgress: gameState.unlockedVaults.length > 0 || gameState.currentVault > 1
  };
}
