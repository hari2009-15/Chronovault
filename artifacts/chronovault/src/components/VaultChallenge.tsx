import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, FileQuestion } from 'lucide-react';
import { VAULTS } from '../data/vaults';
import { VaultDoor } from './VaultDoor';

interface VaultChallengeProps {
  vaultId: number;
  onBack: () => void;
  onSuccess: (id: number) => void;
  onFailure: () => void;
}

export function VaultChallenge({ vaultId, onBack, onSuccess, onFailure }: VaultChallengeProps) {
  const vault = VAULTS.find(v => v.id === vaultId)!;
  const [password, setPassword] = useState("");
  const [doorStatus, setDoorStatus] = useState<'locked' | 'opening' | 'open'>('locked');
  const [isShaking, setIsShaking] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (doorStatus !== 'locked') return;

    if (password.toUpperCase() === vault.password) {
      // Success sequence
      setDoorStatus('opening');
      
      // Flash screen
      setTimeout(() => setShowFlash(true), 500);
      setTimeout(() => setShowFlash(false), 700);
      
      // Open and transition
      setTimeout(() => setDoorStatus('open'), 1500);
      setTimeout(() => {
        onSuccess(vault.id);
      }, 3000);
      
    } else {
      // Failure sequence
      setIsShaking(true);
      onFailure();
      setTimeout(() => setIsShaking(false), 500);
      setPassword("");
    }
  };

  const openClue = () => {
    window.open(vault.clueUrl, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10" style={{ backgroundColor: vault.theme.bg }}>
      {/* Background tint overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay"
        style={{ backgroundColor: vault.theme.accent }}
      />
      
      {/* Red flash for failure */}
      <AnimatePresence>
        {isShaking && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-destructive z-50 pointer-events-none"
          />
        )}
        {showFlash && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white z-50 pointer-events-none mix-blend-overlay"
          />
        )}
      </AnimatePresence>

      <header className="p-6 flex justify-between items-center z-10 relative">
        <button 
          onClick={onBack}
          disabled={doorStatus !== 'locked'}
          className="text-muted-foreground hover:text-foreground flex items-center gap-2 font-mono transition-colors disabled:opacity-50"
        >
          <ArrowLeft className="w-5 h-5" />
          ABORT MISSION
        </button>
        <div className="text-right font-mono">
          <div className="text-sm text-muted-foreground">CURRENT TARGET</div>
          <div className="text-xl text-primary font-bold tracking-widest">{vault.codename}</div>
        </div>
      </header>

      <motion.main 
        className="flex-1 flex flex-col items-center justify-center p-8 z-10 relative"
        animate={isShaking ? { x: [-10, 10, -8, 8, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-12">
          <VaultDoor status={doorStatus} accentColor={vault.theme.accent} />
        </div>

        <div className="w-full max-w-xl text-center space-y-8">
          <p className="font-mono text-muted-foreground tracking-widest uppercase">
            {vault.loreText}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative max-w-md mx-auto">
              <input
                ref={inputRef}
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value.toUpperCase())}
                disabled={doorStatus !== 'locked'}
                className="w-full bg-black/50 border-2 border-primary/50 text-primary font-mono text-2xl p-4 text-center tracking-[0.5em] focus:outline-none focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary))] transition-all rounded disabled:opacity-50 uppercase"
                placeholder="ENTER PASSPHRASE"
                autoComplete="off"
                spellCheck="false"
              />
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2 w-2 h-6 bg-primary animate-flicker pointer-events-none" />
            </div>

            <div className="flex gap-4 justify-center">
              <button
                type="button"
                onClick={openClue}
                disabled={doorStatus !== 'locked'}
                className="px-6 py-3 border-2 border-muted-foreground text-foreground font-bold tracking-widest flex items-center gap-2 hover:border-primary hover:text-primary transition-colors disabled:opacity-50 group relative overflow-hidden rounded"
              >
                <FileQuestion className="w-5 h-5" />
                ACCESS CLUE FILE
                <ExternalLink className="w-4 h-4 opacity-50" />
                
                {/* Classified Stamp */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-12 border-2 border-destructive text-destructive font-bold text-xs tracking-widest px-2 py-0.5 opacity-0 group-hover:opacity-20 pointer-events-none">
                  CLASSIFIED
                </div>
              </button>
              
              <button
                type="submit"
                disabled={doorStatus !== 'locked' || !password}
                className="px-8 py-3 bg-primary text-primary-foreground font-bold tracking-widest hover:shadow-[0_0_20px_hsl(var(--primary))] transition-shadow disabled:opacity-50 rounded"
              >
                SUBMIT
              </button>
            </div>
          </form>
        </div>
      </motion.main>
    </div>
  );
}
