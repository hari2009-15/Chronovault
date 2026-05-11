import { motion } from 'framer-motion';
import { Lock, Unlock } from 'lucide-react';
import { VAULTS } from '../data/vaults';

interface VaultLobbyProps {
  unlockedVaults: number[];
  currentVault: number;
  onSelectVault: (id: number) => void;
  onSelectLocked: () => void;
}

export function VaultLobby({ unlockedVaults, currentVault, onSelectVault, onSelectLocked }: VaultLobbyProps) {
  const completionPercentage = Math.floor((unlockedVaults.length / VAULTS.length) * 100);

  return (
    <div className="min-h-screen p-8 flex flex-col">
      <header className="mb-12 border-b-2 border-muted-foreground/30 pb-6 flex justify-between items-center z-10">
        <div>
          <h2 className="text-3xl font-bold text-foreground tracking-widest">VAULT NETWORK</h2>
          <p className="text-muted-foreground font-mono mt-2">AGENT STATUS: ACTIVE</p>
        </div>
        <div className="text-right w-1/3">
          <p className="font-mono text-primary mb-2">VAULT COMPLETION: {completionPercentage}%</p>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-primary"
            />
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
                transition={{ delay: index * 0.1 }}
                onClick={() => {
                  if (isLocked) {
                    onSelectLocked();
                  } else if (isCurrent) {
                    onSelectVault(vault.id);
                  }
                }}
                className={`
                  relative p-6 border-2 rounded-xl cursor-pointer overflow-hidden group
                  ${isCurrent ? 'border-primary bg-primary/10 shadow-[0_0_15px_hsl(var(--primary))]' : 
                    isUnlocked ? 'border-muted-foreground/50 bg-muted/50 cursor-default' : 
                    'border-muted-foreground/20 bg-card/50 hover:border-destructive/50'}
                `}
                whileHover={isCurrent || isLocked ? { scale: 1.05 } : {}}
              >
                {/* Background tint */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{ backgroundColor: isUnlocked || isCurrent ? vault.theme.accent : 'transparent' }}
                />

                {isLocked && (
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] flex items-center justify-center z-10">
                    <Lock className="w-12 h-12 text-muted-foreground group-hover:text-destructive transition-colors" />
                  </div>
                )}

                <div className="relative z-10 flex flex-col items-center text-center h-full justify-center">
                  <div className="text-5xl font-bold font-sans mb-4 opacity-50">
                    {vault.id.toString().padStart(2, '0')}
                  </div>
                  
                  {isUnlocked ? (
                    <>
                      <h3 className="font-bold text-foreground tracking-wider mb-2">{vault.codename}</h3>
                      <Unlock className="w-6 h-6 text-primary mt-auto" />
                    </>
                  ) : isCurrent ? (
                    <>
                      <h3 className="font-bold text-primary tracking-wider mb-2 glitch-text" data-text="CLASSIFIED">CLASSIFIED</h3>
                      <motion.div
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-xs font-mono text-primary mt-auto border border-primary px-2 py-1 rounded"
                      >
                        TARGET
                      </motion.div>
                    </>
                  ) : (
                    <h3 className="font-bold text-muted-foreground tracking-wider mb-2">CLASSIFIED</h3>
                  )}
                </div>
                
                {/* Current Pulse Outline */}
                {isCurrent && (
                  <motion.div 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 border-2 border-primary rounded-xl"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
