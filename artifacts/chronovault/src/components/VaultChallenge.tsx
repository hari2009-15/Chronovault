import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, FileQuestion } from 'lucide-react';
import { VAULTS } from '../data/vaults';
import { VaultDoor } from './VaultDoor';
import { useAudio } from '../hooks/useAudio';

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
  const [showFailureFlash, setShowFailureFlash] = useState(false);
  const [showSuccessGlow, setShowSuccessGlow] = useState(false);
  const [inputGlow, setInputGlow] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { playKeyClick, playWrongPassword, playAlarmFlash, playCorrectPassword, playVaultOpening, playButtonHover } = useAudio();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter') {
      playKeyClick();
      setInputGlow(true);
      setTimeout(() => setInputGlow(false), 100);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (doorStatus !== 'locked') return;

    if (password.toUpperCase() === vault.password) {
      // Success sequence
      setDoorStatus('opening');
      playCorrectPassword();
      
      setTimeout(() => {
        playVaultOpening();
        setShowSuccessGlow(true);
      }, 500);

      setTimeout(() => setDoorStatus('open'), 1500);
      setTimeout(() => {
        onSuccess(vault.id);
      }, 4000);
      
    } else {
      // Failure sequence
      setIsShaking(true);
      setShowFailureFlash(true);
      playWrongPassword();
      playAlarmFlash();
      onFailure();
      
      setTimeout(() => {
        setIsShaking(false);
        setShowFailureFlash(false);
        setPassword("");
      }, 500);
    }
  };

  const openClue = () => {
    window.open(vault.clueUrl, '_blank');
  };

  return (
    <motion.div 
      initial={{ x: '100%', filter: 'blur(10px)' }}
      animate={{ x: 0, filter: 'blur(0px)' }}
      exit={{ x: '-100%', filter: 'blur(10px)' }}
      transition={{ type: 'spring', damping: 20 }}
      className="min-h-screen flex flex-col relative z-10 overflow-hidden" 
      style={{ backgroundColor: vault.theme.bg }}
    >
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
        style={{ 
          background: `radial-gradient(circle at center, ${vault.theme.accent} 0%, transparent 70%)` 
        }}
      />
      <motion.div
        animate={{ opacity: [0.05, 0.1, 0.05], scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
      >
        <span className="text-[40vw] font-bold font-sans text-white/5 select-none" style={{ color: vault.theme.accent }}>
          {vault.id.toString().padStart(2, '0')}
        </span>
      </motion.div>
      
      {/* Red flash for failure */}
      <AnimatePresence>
        {showFailureFlash && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-destructive z-50 pointer-events-none"
          />
        )}
        {doorStatus !== 'locked' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: doorStatus === 'open' ? 1 : 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 z-40 pointer-events-none mix-blend-screen"
            style={{
              background: `radial-gradient(circle at center, ${vault.theme.accent} 0%, transparent 80%)`
            }}
          />
        )}
      </AnimatePresence>

      {/* Success Zoom */}
      <motion.div
        animate={doorStatus === 'open' ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 pointer-events-none z-0"
      />

      <header className="p-6 flex justify-between items-center z-10 relative">
        <button 
          onClick={onBack}
          disabled={doorStatus !== 'locked'}
          onMouseEnter={playButtonHover}
          className="text-muted-foreground hover:text-foreground flex items-center gap-2 font-mono transition-colors disabled:opacity-50"
        >
          <ArrowLeft className="w-5 h-5" />
          ABORT MISSION
        </button>
        <div className="text-right font-mono">
          <div className="text-sm text-muted-foreground">CURRENT TARGET</div>
          <div className="text-xl font-bold tracking-widest" style={{ color: vault.theme.accent }}>{vault.codename}</div>
        </div>
      </header>

      <motion.main 
        className="flex-1 flex flex-col items-center justify-center p-8 z-20 relative"
        animate={isShaking ? { x: [-20, 20, -15, 15, -8, 8, 0] } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12 relative">
          <VaultDoor status={doorStatus} accentColor={vault.theme.accent} />
          
          {/* Particles from door on success */}
          <AnimatePresence>
            {doorStatus === 'opening' && (
              <>
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                    animate={{ 
                      x: (Math.random() - 0.5) * 400, 
                      y: (Math.random() - 0.5) * 400,
                      opacity: 0,
                      scale: Math.random() * 2 + 1
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                    style={{ backgroundColor: vault.theme.accent, boxShadow: `0 0 10px ${vault.theme.accent}` }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>
        </div>

        <div className="w-full max-w-xl text-center space-y-8">
          <p className="font-mono text-muted-foreground tracking-widest uppercase h-8">
            {isShaking ? (
              <span className="text-destructive font-bold text-2xl glitch-text" data-text="ACCESS DENIED">ACCESS DENIED</span>
            ) : doorStatus !== 'locked' ? (
              <span className="font-bold text-2xl" style={{ color: vault.theme.accent, textShadow: `0 0 10px ${vault.theme.accent}` }}>PASSPHRASE ACCEPTED</span>
            ) : (
              vault.loreText
            )}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative max-w-md mx-auto">
              <input
                ref={inputRef}
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value.toUpperCase())}
                onKeyDown={handleKeyDown}
                disabled={doorStatus !== 'locked'}
                className="w-full bg-black/80 border-2 text-primary font-mono text-3xl p-4 text-center tracking-[0.5em] focus:outline-none transition-all rounded disabled:opacity-0 uppercase"
                style={{ 
                  borderColor: inputGlow ? vault.theme.accent : 'rgba(255,255,255,0.2)',
                  color: vault.theme.accent,
                  boxShadow: inputGlow ? `0 0 20px ${vault.theme.accent}` : 'none'
                }}
                placeholder="ENTER PASSPHRASE"
                autoComplete="off"
                spellCheck="false"
              />
              {doorStatus === 'locked' && (
                <div className="absolute top-1/2 right-4 transform -translate-y-1/2 w-3 h-8 animate-flicker pointer-events-none" style={{ backgroundColor: vault.theme.accent }} />
              )}
            </div>

            <div className="flex gap-4 justify-center">
              <button
                type="button"
                onClick={openClue}
                disabled={doorStatus !== 'locked'}
                onMouseEnter={playButtonHover}
                className="px-6 py-3 border-2 border-muted-foreground text-foreground font-bold tracking-widest flex items-center gap-2 hover:border-primary hover:text-primary transition-colors disabled:opacity-0 group relative overflow-hidden rounded"
              >
                <FileQuestion className="w-5 h-5" />
                ACCESS CLUE FILE
                <ExternalLink className="w-4 h-4 opacity-50" />
              </button>
              
              <button
                type="submit"
                disabled={doorStatus !== 'locked' || !password}
                onMouseEnter={playButtonHover}
                className="px-8 py-3 bg-primary text-primary-foreground font-bold tracking-widest hover:shadow-[0_0_20px_hsl(var(--primary))] transition-shadow disabled:opacity-0 rounded"
              >
                SUBMIT
              </button>
            </div>
          </form>
        </div>
      </motion.main>
    </motion.div>
  );
}
