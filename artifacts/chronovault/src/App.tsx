import { useState } from "react";
import { ParticleBackground } from "./components/ParticleBackground";
import { Mascot } from "./components/Mascot";
import { BootSequence } from "./components/BootSequence";
import { VaultLobby } from "./components/VaultLobby";
import { VaultChallenge } from "./components/VaultChallenge";
import { VictoryScreen } from "./components/VictoryScreen";
import { useGameState } from "./hooks/useGameState";

type Screen = 'boot' | 'lobby' | 'challenge' | 'victory';

function App() {
  const { gameState, unlockVault, markBootSeen, resetProgress, hasProgress } = useGameState();
  
  // Determine initial screen based on state
  const [currentScreen, setCurrentScreen] = useState<Screen>(
    !gameState.hasSeenBoot ? 'boot' : 
    gameState.unlockedVaults.length >= 10 ? 'victory' : 'lobby'
  );
  
  const [mascotState, setMascotState] = useState<'idle' | 'success' | 'failure' | 'boot'>('idle');

  const handleBootComplete = () => {
    markBootSeen();
    setCurrentScreen('lobby');
    setMascotState('idle');
  };

  const handleSelectVault = (id: number) => {
    setCurrentScreen('challenge');
    setMascotState('idle');
  };

  const handleSelectLockedVault = () => {
    setMascotState('failure');
    setTimeout(() => setMascotState('idle'), 4000);
  };

  const handleVaultSuccess = (id: number) => {
    setMascotState('success');
    unlockVault(id);
    setTimeout(() => {
      // Check if this was the last vault (vault 10)
      if (id >= 10 || gameState.unlockedVaults.length >= 9) {
        setCurrentScreen('victory');
      } else {
        setCurrentScreen('lobby');
      }
      setMascotState('idle');
    }, 4000); // Wait for success animation/messages to play out
  };

  const handleVaultFailure = () => {
    setMascotState('failure');
    setTimeout(() => setMascotState('idle'), 4000);
  };

  const handleRestart = () => {
    resetProgress();
    setCurrentScreen('boot');
    setMascotState('boot');
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Global Effects */}
      <ParticleBackground />
      <div className="crt-overlay" />
      <div className="scanline" />

      {/* Screen Router */}
      <div className="relative z-10 w-full h-full">
        {currentScreen === 'boot' && (
          <BootSequence onComplete={handleBootComplete} hasSavedProgress={hasProgress} />
        )}
        
        {currentScreen === 'lobby' && (
          <VaultLobby 
            unlockedVaults={gameState.unlockedVaults} 
            currentVault={gameState.currentVault}
            onSelectVault={handleSelectVault}
            onSelectLocked={handleSelectLockedVault}
          />
        )}
        
        {currentScreen === 'challenge' && (
          <VaultChallenge 
            vaultId={gameState.currentVault}
            onBack={() => setCurrentScreen('lobby')}
            onSuccess={handleVaultSuccess}
            onFailure={handleVaultFailure}
          />
        )}
        
        {currentScreen === 'victory' && (
          <VictoryScreen onRestart={handleRestart} />
        )}
      </div>

      {/* Global Mascot (not shown on victory screen) */}
      {currentScreen !== 'victory' && (
        <Mascot state={currentScreen === 'boot' ? 'boot' : mascotState} />
      )}
    </div>
  );
}

export default App;
