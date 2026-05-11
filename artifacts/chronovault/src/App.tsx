import { useState, useEffect } from 'react';
import { ParticleBackground } from "./components/ParticleBackground";
import { Mascot } from "./components/Mascot";
import { BootSequence } from "./components/BootSequence";
import { VaultLobby } from "./components/VaultLobby";
import { VaultChallenge } from "./components/VaultChallenge";
import { VictoryScreen } from "./components/VictoryScreen";
import { GlitchTransition } from "./components/GlitchTransition";
import { useGameState } from "./hooks/useGameState";
import { useAudio } from "./hooks/useAudio";
import { Volume2, VolumeX } from "lucide-react";

type Screen = 'boot' | 'lobby' | 'challenge' | 'victory';

function App() {
  const { gameState, unlockVault, markBootSeen, resetProgress, hasProgress } = useGameState();
  const { toggleMute, isMuted, startAmbient, initCtx } = useAudio();

  const [muted, setMuted] = useState<boolean>(isMuted());
  const [currentScreen, setCurrentScreen] = useState<Screen>(
    !gameState.hasSeenBoot ? 'boot' :
    gameState.unlockedVaults.length >= 10 ? 'victory' : 'lobby'
  );
  const [mascotState, setMascotState] = useState<'idle' | 'success' | 'failure' | 'boot'>('idle');
  const [transitioning, setTransitioning] = useState(false);
  const [nextScreen, setNextScreen] = useState<Screen | null>(null);
  const [muteHovered, setMuteHovered] = useState(false);

  const switchScreen = (screen: Screen) => {
    setNextScreen(screen);
    setTransitioning(true);
  };

  const handleTransitionComplete = () => {
    if (nextScreen) {
      setCurrentScreen(nextScreen);
      setNextScreen(null);
    }
    setTransitioning(false);
  };

  useEffect(() => {
    const handleInteraction = () => {
      initCtx();
      startAmbient();
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, [initCtx, startAmbient]);

  const handleBootComplete = () => {
    markBootSeen();
    switchScreen('lobby');
    setMascotState('idle');
  };

  const handleSelectVault = (_id: number) => {
    switchScreen('challenge');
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
      if (id >= 10 || gameState.unlockedVaults.length >= 9) {
        switchScreen('victory');
      } else {
        switchScreen('lobby');
      }
      setMascotState('idle');
    }, 4000);
  };

  const handleVaultFailure = () => {
    setMascotState('failure');
    setTimeout(() => setMascotState('idle'), 4000);
  };

  const handleRestart = () => {
    resetProgress();
    switchScreen('boot');
    setMascotState('boot');
  };

  const handleToggleMute = () => {
    const newMuted = toggleMute();
    setMuted(newMuted);
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden font-sans">
      <ParticleBackground />
      <div className="crt-overlay" />
      <div className="scanline" />

      {transitioning && <GlitchTransition onComplete={handleTransitionComplete} />}

      {/* Mute button — reactive to state */}
      <button
        onClick={handleToggleMute}
        onMouseEnter={() => setMuteHovered(true)}
        onMouseLeave={() => setMuteHovered(false)}
        className="fixed top-4 right-4 z-50 p-2 rounded transition-all duration-200"
        style={{
          color: muteHovered ? '#f6c411' : '#8a9ba8',
          filter: muteHovered ? 'drop-shadow(0 0 8px rgba(246,196,17,0.8))' : 'none',
          background: muteHovered ? 'rgba(246,196,17,0.08)' : 'transparent',
          border: muteHovered ? '1px solid rgba(246,196,17,0.3)' : '1px solid transparent',
        }}
        aria-label={muted ? "Unmute" : "Mute"}
      >
        {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
      </button>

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
            onBack={() => switchScreen('lobby')}
            onSuccess={handleVaultSuccess}
            onFailure={handleVaultFailure}
          />
        )}
        {currentScreen === 'victory' && (
          <VictoryScreen onRestart={handleRestart} />
        )}
      </div>

      {currentScreen !== 'victory' && (
        <Mascot state={currentScreen === 'boot' ? 'boot' : mascotState} />
      )}
    </div>
  );
}

export default App;
