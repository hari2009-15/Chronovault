import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../hooks/useAudio';

const BOOT_TEXT = [
  "CHRONOVAULT SYSTEMS ONLINE",
  "INITIALIZING VAULT SEQUENCE",
  "10 VAULTS DETECTED",
  "CLEARANCE REQUIRED"
];

interface BootSequenceProps {
  onComplete: () => void;
  hasSavedProgress: boolean;
}

export function BootSequence({ onComplete, hasSavedProgress }: BootSequenceProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [showTitle, setShowTitle] = useState(false);
  const [started, setStarted] = useState(false);
  const { playBootBeep, playCorrectPassword, playButtonHover, initCtx } = useAudio();

  useEffect(() => {
    // Before typing starts: 0.5s of complete black, then a screen flash
    const timer = setTimeout(() => {
      setStarted(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!started) return;
    let currentLine = 0;
    
    const interval = setInterval(() => {
      if (currentLine < BOOT_TEXT.length) {
        setLines(prev => [...prev, BOOT_TEXT[currentLine]]);
        playBootBeep();
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowTitle(true), 1000);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [started, playBootBeep]);

  const handleEnter = () => {
    initCtx();
    playCorrectPassword();
    onComplete();
  };

  if (!started) {
    return <div className="fixed inset-0 bg-black z-50" />;
  }

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background font-mono p-8 z-10">
      <motion.div 
        initial={{ opacity: 1, backgroundColor: 'white' }}
        animate={{ opacity: 0, backgroundColor: 'transparent' }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 pointer-events-none z-50"
      />
      
      <div className="w-full max-w-2xl relative z-10">
        <div className="space-y-6 mb-12 min-h-[220px]">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl md:text-2xl tracking-widest font-bold"
              style={{ color: '#f6c411', textShadow: '0 0 10px #f6c411' }}
            >
              {`> ${line}`}
            </motion.p>
          ))}
          {!showTitle && lines.length < BOOT_TEXT.length && (
            <motion.p
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-xl md:text-2xl"
              style={{ color: '#f6c411' }}
            >
              {`> _`}
            </motion.p>
          )}
        </div>

        {showTitle && (
          <motion.div
            className="flex flex-col items-center relative"
          >
            <div className="relative mb-12 flex justify-center w-full">
              <motion.h1 
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: 'spring', damping: 15 }}
                className="text-6xl md:text-8xl font-bold font-sans text-primary absolute left-1/2 -translate-x-1/2 tracking-widest text-center"
                style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)', filter: 'drop-shadow(0 0 20px hsl(var(--primary)))' }}
              >
                CHRONOVAULT
              </motion.h1>
              <motion.h1 
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: 'spring', damping: 15 }}
                className="text-6xl md:text-8xl font-bold font-sans text-primary tracking-widest text-center"
                style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)', filter: 'drop-shadow(0 0 20px hsl(var(--primary)))' }}
              >
                CHRONOVAULT
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, rotate: -45, scale: 2 }}
                animate={{ opacity: 1, rotate: -15, scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute -top-4 -right-12 border-4 border-destructive text-destructive font-bold text-2xl tracking-widest px-4 py-1"
              >
                CLASSIFIED
              </motion.div>
            </div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-sm font-mono tracking-widest mb-12 text-center text-muted-foreground"
            >
              UNDERGROUND VAULT ACCESS TERMINAL
            </motion.p>
            
            <div className="flex flex-col gap-6 w-full max-w-md">
              {hasSavedProgress && (
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px hsl(var(--primary))" }}
                  whileTap={{ scale: 0.95 }}
                  onHoverStart={playButtonHover}
                  onClick={handleEnter}
                  className="w-full py-4 border-2 border-primary text-primary font-bold text-xl uppercase tracking-widest relative overflow-hidden group bg-primary/10"
                >
                  <span className="relative z-10">Resume Mission</span>
                </motion.button>
              )}
              
              <div className="relative w-full">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 border-2 border-primary rounded-lg z-0"
                />
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(var(--primary))" }}
                  whileTap={{ scale: 0.95 }}
                  onHoverStart={playButtonHover}
                  onClick={handleEnter}
                  className="relative z-10 w-full py-4 bg-primary text-primary-foreground font-bold text-xl uppercase tracking-widest shadow-[0_0_15px_hsl(var(--primary))] rounded-lg"
                >
                  Enter Vault System
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
