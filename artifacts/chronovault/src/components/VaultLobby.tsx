import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, AlertTriangle } from 'lucide-react';
import { VAULTS } from '../data/vaults';
import { useAudio } from '../hooks/useAudio';

interface VaultLobbyProps {
  unlockedVaults: number[];
  currentVault: number;
  onSelectVault: (id: number) => void;
  onSelectLocked: () => void;
}

export function VaultLobby({ unlockedVaults, currentVault, onSelectVault, onSelectLocked }: VaultLobbyProps) {
  const completionPercentage = Math.floor((unlockedVaults.length / VAULTS.length) * 100);
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }));
  const { playButtonHover, playWrongPassword, playAlarmFlash } = useAudio();
  const [glitchTitle, setGlitchTitle] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchTitle(true);
      setTimeout(() => setGlitchTitle(false), 200);
    }, 3000);
    return () => clearInterval(glitchInterval);
  }, []);

  const handleSelectLocked = () => {
    playWrongPassword();
    playAlarmFlash();
    onSelectLocked();
  };

  return (
    <div className="min-h-screen p-8 flex flex-col relative z-10">
      <header className="mb-12 border-b-2 border-muted-foreground/30 pb-6 flex justify-between items-start z-10">
        <div>
          <h2 
            className={`text-3xl md:text-5xl font-bold tracking-widest uppercase transition-all ${glitchTitle ? 'glitch-text text-white' : 'text-primary'}`} 
            data-text="VAULT NETWORK ONLINE"
          >
            VAULT NETWORK ONLINE
          </h2>
          <div className="flex items-center gap-4 mt-4">
            <div className="text-xl text-muted-foreground font-mono bg-black/50 px-4 py-2 border border-primary/20">
              {time}
            </div>
            <motion.div 
              animate={{ opacity: [1, 0.5, 1] }} 
              transition={{ repeat: Infinity, duration: 1 }}
              className="flex items-center gap-2 bg-destructive/20 text-destructive border border-destructive px-4 py-2 font-mono"
            >
              <AlertTriangle className="w-5 h-5" />
              {VAULTS.length - unlockedVaults.length} VAULTS REMAINING
            </motion.div>
          </div>
        </div>
        <div className="text-right w-1/3 max-w-sm">
          <p className="font-mono text-primary mb-2 text-xl font-bold">COMPLETION: {completionPercentage}%</p>
          <div className="h-4 bg-black/50 border border-primary/30 rounded-full overflow-hidden relative">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-primary relative"
              style={{ boxShadow: '0 0 10px hsl(var(--primary))' }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]" />
            </motion.div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-6xl w-full">
          {VAULTS.map((vault, index) => {
            const isUnlocked = unlockedVaults.includes(vault.id);
            const isCurrent = vault.id === currentVault;
            const isLocked = !isUnlocked && !isCurrent;

            return (
              <motion.div
                key={vault.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  if (isLocked) {
                    handleSelectLocked();
                  } else if (isCurrent) {
                    onSelectVault(vault.id);
                  }
                }}
                onHoverStart={isCurrent ? playButtonHover : undefined}
                className={`
                  relative p-6 cursor-pointer overflow-hidden group aspect-square
                  ${isCurrent ? 'bg-primary/10' : 
                    isUnlocked ? 'bg-muted/30 cursor-default' : 
                    'bg-black/50'}
                `}
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  border: isCurrent ? '2px solid hsl(var(--primary))' : 'none'
                }}
                whileHover={isCurrent ? { scale: 1.05 } : isLocked ? { scale: 0.95 } : {}}
              >
                {/* Hexagon Border Hack since clip-path cuts off borders */}
                <div 
                  className="absolute inset-[2px] z-0 pointer-events-none transition-colors duration-300"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    backgroundColor: isCurrent ? 'transparent' : isUnlocked ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.8)',
                    boxShadow: isCurrent ? 'inset 0 0 20px hsl(var(--primary))' : 'none'
                  }}
                />

                {/* Background tint */}
                <div 
                  className="absolute inset-0 opacity-20 z-0"
                  style={{ backgroundColor: isUnlocked || isCurrent ? vault.theme.accent : 'transparent' }}
                />

                {isLocked && (
                  <div className="absolute inset-0 bg-background/90 backdrop-blur-sm flex flex-col items-center justify-center z-20 group-hover:bg-destructive/20 transition-colors">
                    <Lock className="w-12 h-12 text-muted-foreground group-hover:text-destructive transition-colors mb-2" />
                    <span className="font-mono text-xs text-muted-foreground group-hover:text-destructive tracking-widest">RESTRICTED</span>
                    
                    {/* Scan animation on hover */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-destructive/50 to-transparent h-[10%] opacity-0 group-hover:opacity-100 animate-[scanline_2s_linear_infinite]" />
                  </div>
                )}

                <div className="relative z-10 flex flex-col items-center text-center h-full justify-center mt-2">
                  <div className="text-5xl font-bold font-sans mb-2 opacity-50 font-mono">
                    {vault.id.toString().padStart(2, '0')}
                  </div>
                  
                  {isUnlocked ? (
                    <>
                      <h3 className="font-bold text-foreground tracking-wider mb-2 text-sm">{vault.codename}</h3>
                      <Unlock className="w-6 h-6 text-primary mt-auto" style={{ filter: 'drop-shadow(0 0 5px hsl(var(--primary)))' }} />
                      <span className="text-[10px] text-primary mt-1 font-mono tracking-widest">BREACHED</span>
                    </>
                  ) : isCurrent ? (
                    <>
                      <h3 className="font-bold text-primary tracking-wider mb-1 text-sm glitch-text" data-text="CLASSIFIED">CLASSIFIED</h3>
                      <motion.div
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-[10px] font-mono text-primary mt-auto border border-primary px-2 py-0.5"
                      >
                        TARGET
                      </motion.div>
                    </>
                  ) : null}
                </div>
                
                {isCurrent && (
                  <div className="absolute inset-0 bg-primary/80 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                    <span className="text-primary-foreground font-bold font-mono tracking-widest text-lg">ENTER NOW</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <footer className="mt-auto pt-6 border-t-2 border-muted-foreground/30 flex items-center justify-between z-10">
        <div className="font-mono text-sm text-primary tracking-widest">
          CHRONOVAULT SYSTEMS // AGENT STATUS: ACTIVE // VAULTS COMPROMISED: {unlockedVaults.length}/10
        </div>
        <div className="w-1/2 overflow-hidden bg-black/50 border border-primary/20 py-1 px-4">
          <motion.div
            animate={{ x: ["100%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="whitespace-nowrap font-mono text-xs text-muted-foreground"
          >
            CLASSIFIED INTELLIGENCE // ACCESS GRANTED TO LEVEL {currentVault} // INTRUSION DETECTED IN SECTOR 7 // AWAITING FURTHER DIRECTIVES...
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
